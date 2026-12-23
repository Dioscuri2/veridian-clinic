import { thanksDocServiceUrl } from "@/data/panels";

/**
 * Partner rates on the Discovery consultation. The public price stays in
 * data/panels.ts; only the partner's own landing page shows the rate below.
 *
 * TO PUT A PARTNER LIVE (Dr Tosin only):
 *   1. Create a separate "Link only" service in ThanksDoc priced at ratePence and
 *      copy its booking slug into bookingSlug. Do not use a discount code: codes
 *      there apply to every service, blood panels included.
 *   2. Set approvedOn to the date of approval.
 * Until then the landing page redirects to /discovery-call.
 *
 * The booking link is unlisted, not secret: anyone who has it can book the rate.
 */
export type Partner = {
  slug: string;
  clubName: string;
  ratePence: number;
  /** ThanksDoc booking slug of the partner's own service, copied from its booking link. */
  bookingSlug: string;
  /** ISO date Dr Tosin approved the page and the rate. null = not live. */
  approvedOn: string | null;
};

export const PARTNERS: Partner[] = [
  { slug: "flempton", clubName: "Flempton Golf Club", ratePence: 8900, bookingSlug: "flempton-member-gp-health-review", approvedOn: "2026-12-23" },
];

/** How a visitor reached the partner page, from utm_medium. Anything else counts as "other". */
export const PARTNER_MEDIUMS = ["newsletter", "poster", "talk", "email", "referral", "website", "advert", "other"] as const;
export type PartnerMedium = (typeof PARTNER_MEDIUMS)[number];

export const PARTNER_EVENTS = ["view", "quiz_start", "quiz_complete", "booking_click"] as const;
export type PartnerEventName = (typeof PARTNER_EVENTS)[number];

export const toPartnerMedium = (value: unknown): PartnerMedium =>
  PARTNER_MEDIUMS.find((m) => m === value) ?? "other";

/** NEXT_PUBLIC_PARTNER_PREVIEW=1 shows unapproved partner pages. Never set it on Railway. */
const PREVIEW = process.env.NEXT_PUBLIC_PARTNER_PREVIEW === "1";

/** The partner, only if its page may be shown. */
export const visiblePartner = (slug: string | null | undefined): Partner | undefined =>
  PARTNERS.find((p) => p.slug === slug && (p.approvedOn !== null || PREVIEW));

/** Booking link tagged so ThanksDoc reports the partner and channel back to us. */
export const partnerBookUrl = (partner: Partner, medium: PartnerMedium): string =>
  thanksDocServiceUrl(partner.bookingSlug, `${partner.slug}-${medium}`);
