"use client";
import { useEffect } from "react";
import type { PartnerMedium } from "@/data/partners";
import { sendPartnerEvent } from "@/lib/partnerEvent";

type Props = { partner: string; medium: PartnerMedium };

export function PartnerView({ partner, medium }: Props) {
  useEffect(() => sendPartnerEvent(partner, "view", medium), [partner, medium]);
  return null;
}

export function PartnerBookButton({ partner, medium, href, full }: Props & { href: string; full?: boolean }) {
  return (
    <a
      href={href}
      className={`btn btn-go${full ? " btn-full" : ""}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => sendPartnerEvent(partner, "booking_click", medium)}
    >
      Book your review →
    </a>
  );
}
