import { bookUrl } from "@/data/panels";
import type { SiteChannel, SiteEventName } from "@/data/siteEvents";

// Where this visit came from, kept in memory only: no cookie, no storage, no identifier.
// A full page reload forgets it, and the next step is then counted as "unknown".
let channel: SiteChannel | null = null;

function visitChannel(): SiteChannel {
  if (channel) return channel;
  const query = new URLSearchParams(window.location.search);
  const tag = `${query.get("utm_medium") ?? ""} ${query.get("utm_source") ?? ""}`.toLowerCase();
  const host = document.referrer ? new URL(document.referrer).hostname : "";
  channel = /cpc|paid|advert/.test(tag) ? "advert"
    : /email|newsletter|brevo/.test(tag) ? "email"
    : /social|facebook|instagram|linkedin|tiktok|youtube/.test(tag) || /facebook|instagram|linkedin|tiktok|youtube|t\.co$|x\.com$/.test(host) ? "social"
    : /google|bing|duckduckgo|yahoo|ecosia/.test(host) ? "search"
    : host === window.location.hostname ? "unknown"
    : host || tag.trim() ? "referral"
    : "direct";
  return channel;
}

/** Count one step of the public booking journey. Sends the step and the channel, nothing about the person. */
export function sendSiteEvent(event: SiteEventName) {
  fetch("/api/site-event", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ event, channel: visitChannel() }),
    keepalive: true,
  }).catch(() => {});
}

/** Review booking link carrying page and channel, which ThanksDoc records against the booking. */
export const taggedReviewUrl = (from: string) => bookUrl("discovery", `${from}-${visitChannel()}`);
