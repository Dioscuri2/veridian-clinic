import type { MetadataRoute } from "next";

const siteUrl = "https://veridianclinic.com";

// Each route carries the date its page last actually changed (from git), not
// the build time. A sitemap that says every page changed today on every deploy
// teaches crawlers to ignore lastmod altogether. Update the date when you
// change a page, and add new routes here.
const staticRoutes: [route: string, lastModified: string][] = [
  ["", "2026-12-25"],
  ["/about", "2026-12-25"],
  ["/assessments", "2026-12-25"],
  ["/metabolic-turnaround", "2026-12-25"],
  ["/blog", "2026-12-25"],
  ["/blog/apob-vs-ldl", "2026-12-25"],
  ["/blog/fast-insulin", "2026-12-25"],
  ["/blog/homocysteine", "2026-12-25"],
  ["/blog/leptin-resistance", "2026-12-25"],
  ["/blog/lipoprotein-a-apob-triglycerides", "2026-12-25"],
  ["/blog/multivitamins", "2026-12-25"],
  ["/blog/nhs-waiting-list-record", "2026-12-25"],
  ["/blog/nhs-weight-loss-drug-rollout", "2026-12-25"],
  ["/blog/what-private-gp-checks-nhs-doesnt", "2026-12-25"],
  ["/blog/omega-3", "2026-12-25"],
  ["/blog/reversing-metabolic-syndrome", "2026-12-25"],
  ["/blog/should-i-take-a-statin", "2026-12-25"],
  ["/blog/sulforaphane", "2026-12-25"],
  ["/blog/tyg-index-heart-disease", "2026-11-15"],
  ["/blog/vigorous-exercise", "2026-12-25"],
  ["/blog/vitamin-d", "2026-12-25"],
  ["/blood-tests", "2026-12-25"],
  ["/blood-tests/apob", "2026-12-25"],
  ["/blood-tests/biological-age", "2026-12-25"],
  ["/blood-tests/cardiovascular-risk", "2026-12-25"],
  ["/blood-tests/fasting-insulin", "2026-12-25"],
  ["/blood-tests/fatigue-energy", "2026-12-25"],
  ["/blood-tests/lipoprotein-a", "2026-12-25"],
  ["/blood-tests/mens-testosterone", "2026-12-25"],
  ["/blood-tests/metabolic-weight", "2026-12-25"],
  ["/blood-tests/optimiser-baseline", "2026-12-25"],
  ["/blood-tests/womens-hormones", "2026-12-25"],
  ["/tired-all-the-time-blood-tests-normal", "2026-12-25"],
  ["/book", "2026-09-11"],
  ["/contact", "2026-12-25"],
  ["/cookies", "2026-12-25"],
  ["/discovery-call", "2026-12-25"],
  ["/executive-waitlist", "2026-06-15"],
  ["/gp-consultations", "2026-12-25"],
  ["/markers-guide", "2026-12-25"],
  ["/metabolic-quiz", "2026-12-25"],
  ["/metabolic-reset-guide", "2026-12-25"],
  ["/perimenopause-guide", "2026-12-25"],
  ["/perimenopause-quiz", "2026-11-10"],
  ["/micronutrient-test", "2026-12-25"],
  ["/private-gp-cambridge", "2026-12-25"],
  ["/privacy", "2026-12-25"],
  ["/terms", "2026-12-25"],
  ["/weight-loss", "2026-12-25"],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return staticRoutes.map(([route, lastModified]) => ({
    url: `${siteUrl}${route}`,
    lastModified,
    changeFrequency: route.startsWith("/blog") ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.includes("metabolic-quiz") ? 0.9 : route.startsWith("/blood-tests") ? 0.85 : 0.7,
  }));
}
