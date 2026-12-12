import { NextRequest, NextResponse } from "next/server";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

// ── Security headers on every response ───────────────────────────────────────
const SECURITY_HEADERS: Record<string, string> = {
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Permitted-Cross-Domain-Policies": "none",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(self \"https://js.stripe.com\"), interest-cohort=()",
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "Content-Security-Policy": [
    "default-src 'self'",
    // GA4 and the Meta Pixel load only after cookie consent (components/Analytics.tsx).
    // Without their hosts here the browser refused both, so no visit was recorded May-Dec 2026.
    "script-src 'self' 'unsafe-inline' https://js.stripe.com https://challenges.cloudflare.com https://*.googletagmanager.com https://connect.facebook.net",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "img-src 'self' data: blob: https://challenges.cloudflare.com https://*.google-analytics.com https://*.googletagmanager.com https://www.facebook.com",
    "font-src 'self' https://fonts.gstatic.com",
    "frame-src https://js.stripe.com https://hooks.stripe.com https://challenges.cloudflare.com",
    "connect-src 'self' https://api.stripe.com https://checkout.stripe.com https://challenges.cloudflare.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://www.facebook.com https://connect.facebook.net",
    "form-action 'self' https://checkout.stripe.com",
    "object-src 'none'",
    "base-uri 'self'",
    "upgrade-insecure-requests",
  ].join("; "),
};

// ── Honeypot trap paths, touching these = instant session ban ────────────────
// Bots probe for WordPress, PHPMyAdmin, env files, shells, backups.
// Real users never visit these. Touching one = automatically blocked.
const HONEYPOT_PREFIXES = [
  "/wp-admin", "/wp-login", "/wp-content", "/wordpress",
  "/phpmyadmin", "/pma", "/myadmin", "/mysql",
  "/.env", "/.git", "/.svn", "/.htaccess",
  "/config.php", "/configuration.php", "/web.config",
  "/backup", "/dump", "/db.sql", "/database",
  "/xmlrpc.php", "/cgi-bin", "/shell", "/cmd",
  "/upload.php", "/webshell", "/eval",
  "/etc/passwd", "/proc/self", "/var/www",
  "/admin/config", "/administrator",
  "/.well-known/acme-challenge/../",
];

// ── Known attack tool and headless-scraper User-Agent signatures ──────────────
// These patterns appear in automated scanning tools, not real browsers.
const BAD_UA_PATTERNS = [
  /python-requests/i,    // Python requests lib
  /python-urllib/i,
  /go-http-client/i,     // Go's default HTTP client (curl replacement for bots)
  /libwww-perl/i,
  /lwp-trivial/i,
  /curl\//i,             // Bare curl (real users use browsers)
  /wget\//i,
  /scrapy/i,
  /mechanize/i,
  /nikto/i,              // Vulnerability scanner
  /nmap/i,               // Network scanner
  /masscan/i,
  /sqlmap/i,             // SQL injection tool
  /dirbuster/i,          // Directory brute-forcer
  /dirb\b/i,
  /gobuster/i,
  /zgrab/i,
  /nuclei/i,             // Bug bounty scanner (also abused)
  /burpsuite/i,          // Burp Suite (pen testing tool)
  /acunetix/i,           // Web vulnerability scanner
  /nessus/i,
  /openvas/i,
  /havij/i,              // SQL injection tool
  /w3af/i,
  /hydra/i,              // Password brute-forcer
  /medusa\//i,
  /metasploit/i,
  /arachni/i,
  /skipfish/i,
  /vega\//i,
  /paros/i,
  /appscan/i,
  /websecurify/i,
];

// ── Rate limits: max requests per minute per IP per endpoint group ────────────
// These are tight because legitimate users don't hammer a single endpoint.
const RATE_LIMIT_RULES: Array<{ prefix: string; limit: number }> = [
  { prefix: "/api/checkout",       limit: 5  },  // Card-testing protection
  { prefix: "/api/guide-download", limit: 3  },  // Prevent PDF scraping
  { prefix: "/api/peri-guide-download", limit: 3 },
  { prefix: "/api/ava-chat",       limit: 12 },  // Groq API cost protection
  { prefix: "/api/newsletter",     limit: 8  },  // Anti-spam
  { prefix: "/api/quiz-lead",      limit: 10 },
  { prefix: "/api/admin",          limit: 15 },
  { prefix: "/api/social",        limit: 20 },
  { prefix: "/api/auth",          limit: 5  },
  { prefix: "/api/",              limit: 30 },
  { prefix: "/admin",             limit: 20 },
];
const WINDOW_MS = 60_000;

// ── In-process fallback (used when Redis is unavailable) ─────────────────────
const rateLimitStore = new Map<string, { hits: number; windowEnd: number }>();
const bannedIPs = new Map<string, number>(); // IP → ban expiry timestamp

// ── Upstash Redis: distributed rate limiting ─────────────────────────────────
// Lazily initialised so the module loads even without env vars (local dev / fallback).
let _redis: Redis | null = null;
const _limiters = new Map<number, Ratelimit>();

function getRedisLimiter(limit: number): Ratelimit | null {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  if (!_redis) _redis = new Redis({ url, token });
  if (!_limiters.has(limit)) {
    _limiters.set(limit, new Ratelimit({
      redis: _redis,
      limiter: Ratelimit.slidingWindow(limit, "60 s"),
      prefix: "vc_rl",
    }));
  }
  return _limiters.get(limit)!;
}

function getIP(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

function isBadUserAgent(ua: string): boolean {
  if (!ua || ua.length < 8) return true;
  return BAD_UA_PATTERNS.some((p) => p.test(ua));
}

function getRateLimitForPath(pathname: string): number {
  for (const rule of RATE_LIMIT_RULES) {
    if (pathname.startsWith(rule.prefix)) return rule.limit;
  }
  return 120;
}

async function isRateLimited(ip: string, pathname: string): Promise<boolean> {
  const limit = getRateLimitForPath(pathname);
  const bucket = `${ip}::${pathname.split("/").slice(0, 3).join("/")}`;

  const limiter = getRedisLimiter(limit);
  if (limiter) {
    try {
      const { success } = await limiter.limit(bucket);
      return !success;
    } catch {
      // Redis unavailable, fall through to in-memory
    }
  }

  // In-memory fallback
  const now = Date.now();
  const entry = rateLimitStore.get(bucket);
  if (!entry || now > entry.windowEnd) {
    rateLimitStore.set(bucket, { hits: 1, windowEnd: now + WINDOW_MS });
    return false;
  }
  entry.hits++;
  return entry.hits > limit;
}

function isHoneypotPath(pathname: string): boolean {
  const lower = pathname.toLowerCase();
  // Path traversal attempts
  if (lower.includes("..") || lower.includes("%2e%2e") || lower.includes("%252e")) {
    return true;
  }
  return HONEYPOT_PREFIXES.some((p) => lower.startsWith(p));
}

// Admin session: HMAC-SHA256(key=ADMIN_PASSWORD, data="veridian-admin-v1") as hex
async function computeAdminToken(password: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(password),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode("veridian-admin-v1"));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return result === 0;
}

export async function proxy(request: NextRequest) {
  const ip = getIP(request);
  const { pathname } = request.nextUrl;
  const ua = request.headers.get("user-agent") || "";
  const method = request.method;
  const isApi = pathname.startsWith("/api/");
  const isAdmin = pathname.startsWith("/admin");

  // 0. Canonical host: 301 www to apex (build URL explicitly: nextUrl carries
  // the internal Railway port, which must not leak into the Location header)
  const host = request.headers.get("host") || "";
  if (host === "www.veridianclinic.com") {
    return NextResponse.redirect(
      `https://veridianclinic.com${pathname}${request.nextUrl.search}`,
      301,
    );
  }

  // 1. Banned IPs: hard block
  if ((bannedIPs.get(ip) ?? 0) > Date.now()) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  // 2. Honeypot trap: ban the IP and return a convincing 404
  if (isHoneypotPath(pathname)) {
    bannedIPs.set(ip, Date.now() + 3_600_000); // 1-hour TTL
    return new NextResponse("Not Found", { status: 404 });
  }

  // 3. Bad User-Agent on API/admin routes: automated scanner fingerprinting
  // Cron and health endpoints are exempt: cron uses x-cron-secret, health is pinged by uptime monitors
  const isInternalEndpoint = pathname === "/api/nurture-drip" || pathname === "/api/health";
  if ((isApi || isAdmin) && !isInternalEndpoint && isBadUserAgent(ua)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  // 4. Origin check on sensitive POST endpoints (CSRF + bot protection)
  //    Stripe webhooks are excluded, they legitimately have no Origin header.
  if (
    method === "POST" &&
    isApi &&
    !pathname.startsWith("/api/webhooks/")
  ) {
    const origin = request.headers.get("origin") || "";
    const ct = request.headers.get("content-type") || "";

    // Require content-type on POST (bots often skip it)
    if (!ct) {
      return NextResponse.json({ error: "Bad request" }, { status: 400 });
    }

    // Require Origin to come from our domain (or be absent for same-origin same-tab fetches)
    if (
      origin &&
      !origin.startsWith("https://veridianclinic.com") &&
      !origin.startsWith("https://www.veridianclinic.com") &&
      !origin.startsWith("https://veridianclinic-") && // Vercel preview deployments
      !origin.startsWith("http://localhost")             // Local dev
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  }

  // 5. Rate limiting
  if (await isRateLimited(ip, pathname)) {
    const limit = getRateLimitForPath(pathname);
    return NextResponse.json(
      { error: "Too many requests. Please try again shortly." },
      {
        status: 429,
        headers: {
          "Retry-After": "60",
          "X-RateLimit-Limit": String(limit),
        },
      }
    );
  }

  // 6. Admin route auth check
  if (isAdmin && pathname !== "/admin/login") {
    const sessionCookie = request.cookies.get("__va")?.value;
    const adminPassword = process.env.ADMIN_PASSWORD || "";

    if (!sessionCookie || !adminPassword) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }

    const expected = await computeAdminToken(adminPassword);
    if (!timingSafeEqual(sessionCookie, expected)) {
      const res = NextResponse.redirect(new URL("/admin/login", request.url));
      res.cookies.delete("__va");
      return res;
    }
  }

  // 7. Attach security headers to all responses
  const response = NextResponse.next();
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) {
    response.headers.set(k, v);
  }
  return response;
}

export const config = {
  matcher: [
    // All routes except Next.js internals and static files
    "/((?!_next/static|_next/image|favicon\\.ico|.*\\.png$|.*\\.jpg$|.*\\.jpeg$|.*\\.svg$|.*\\.ico$|.*\\.woff2?$).*)",
  ],
};
