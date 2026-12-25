"use client";
import { useEffect } from "react";
import { bookUrl } from "@/data/panels";
import type { SiteEventName } from "@/data/siteEvents";
import { sendSiteEvent, taggedReviewUrl } from "@/lib/siteEvent";

export function SiteView({ event }: { event: SiteEventName }) {
  useEffect(() => sendSiteEvent(event), [event]);
  return null;
}

/** Every public "Book your review" button. `from` names the page it sits on. */
export function ReviewBookButton({ from, full }: { from: string; full?: boolean }) {
  return (
    <a
      href={bookUrl("discovery", from)}
      className={`btn btn-go${full ? " btn-full" : ""}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        e.currentTarget.href = taggedReviewUrl(from);
        sendSiteEvent("booking_click");
      }}
    >
      Book your review →
    </a>
  );
}
