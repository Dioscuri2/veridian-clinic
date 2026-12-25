"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID ?? "";

// No advertising pixel, on purpose: health information must never reach an advertising
// platform, and here even the page visited can suggest a health concern.
// Google Analytics is also kept off pages that collect or show health information.
// Pages named after a condition or symptom are private too: visiting one suggests a health concern.
const PRIVATE_PATHS = ["/admin", "/intake", "/metabolic-quiz", "/perimenopause-quiz", "/perimenopause-guide", "/weight-loss", "/blood-tests", "/micronutrient-test", "/tired-all-the-time-blood-tests-normal"];
const isPrivate = (path: string) => PRIVATE_PATHS.some((p) => path === p || path.startsWith(`${p}/`));

function loadGA4() {
  const w = window as any;
  if (w._ga4Loaded) return;
  w._ga4Loaded = true;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
  document.head.appendChild(script);

  w.dataLayer = w.dataLayer || [];
  // Google's tag ignores plain arrays: it only processes the `arguments` object.
  const gtag: any = function () { w.dataLayer.push(arguments); };
  w.gtag = gtag;
  gtag("js", new Date());
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted", // only reached after the visitor accepted
  });
  gtag("config", GA4_ID, { anonymize_ip: true, allow_google_signals: false });
}

export default function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (!GA4_ID) return;
    // Google's own off switch, for when a visitor moves on to a private page.
    (window as any)[`ga-disable-${GA4_ID}`] = isPrivate(pathname);
    if (isPrivate(pathname)) return;

    if (localStorage.getItem("vc_cookie_consent") === "granted") loadGA4();
    function handleConsent(e: Event) {
      if ((e as CustomEvent).detail === "granted") loadGA4();
    }
    window.addEventListener("consentUpdated", handleConsent);
    return () => window.removeEventListener("consentUpdated", handleConsent);
  }, [pathname]);

  return null;
}
