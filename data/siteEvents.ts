/** Anonymous counts for the public booking journey, shown at /admin/partners. */
export const SITE_EVENTS = ["home_view", "review_view", "quiz_start", "quiz_complete", "booking_click"] as const;
export type SiteEventName = (typeof SITE_EVENTS)[number];

export const SITE_CHANNELS = ["search", "social", "email", "advert", "referral", "direct", "unknown"] as const;
export type SiteChannel = (typeof SITE_CHANNELS)[number];
