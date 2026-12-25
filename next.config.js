/** @type {import('next').NextConfig} */
const path = require("path");

const nextConfig = {
  reactStrictMode: true,
  serverExternalPackages: ["stripe"],
  turbopack: {
    root: path.join(__dirname),
  },
  images: {
    domains: [],
  },
  outputFileTracingIncludes: {
    "/api/guide-download": ["./private/**/*"],
  },
  async redirects() {
    return [
      // Energy Screen (£195) retired 2026-08-21, collapsed into the £249
      // Energy & Fatigue panel. Permanent redirect preserves SEO equity.
      {
        source: "/blood-tests/metabolic-screen",
        destination: "/blood-tests/fatigue-energy",
        permanent: true,
      },
      // Short URL for print. Leaflets and QR codes use veridianclinic.com/gp
      // because a printed address has to be short enough to retype by hand.
      // Query strings are forwarded, so /gp?c=ph carries the campaign tag
      // through to analytics. Temporary, so the short URL stays reusable.
      {
        source: "/gp",
        destination: "/gp-consultations",
        permanent: false,
      },
      // Retired quiz routes (2026-11-10). The two live quizzes are
      // /metabolic-quiz and /perimenopause-quiz. Permanent, so search engines
      // move any ranking the old URLs held onto the live quiz.
      { source: "/quiz", destination: "/metabolic-quiz", permanent: true },
      { source: "/metabolic-age", destination: "/metabolic-quiz", permanent: true },
      { source: "/metabolic-scorecard", destination: "/metabolic-quiz", permanent: true },
      { source: "/scorecard", destination: "/metabolic-quiz", permanent: true },
      // Folded into the result page, which now shows the £97 code directly.
      { source: "/metabolic-quiz/scorecard", destination: "/metabolic-quiz", permanent: true },
      { source: "/metabolic-quiz/thank-you", destination: "/metabolic-quiz", permanent: true },
      // North West London / Golders Green page withdrawn 2026-10-16: the
      // face-to-face room there is no longer planned, so every promise on it
      // was unshippable. Temporary, because the site rebuild may reinstate a
      // virtual-only NW London landing page.
      {
        source: "/private-gp-north-west-london",
        destination: "/gp-consultations",
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/linkedin-cards/:path*",
        headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
      },
    ];
  },
};

module.exports = nextConfig;
