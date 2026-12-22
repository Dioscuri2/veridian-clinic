import type { PartnerEventName, PartnerMedium } from "@/data/partners";

/** Count one partner funnel step. Sends no personal data and sets no cookie. */
export function sendPartnerEvent(partner: string, event: PartnerEventName, medium: PartnerMedium) {
  fetch("/api/partner-event", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ partner, event, medium }),
    keepalive: true, // survives the page change when a booking link is clicked
  }).catch(() => {});
}
