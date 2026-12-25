import { r } from "@/lib/intakeStore";
import type { PartnerEventName, PartnerMedium } from "@/data/partners";

// Anonymous daily totals per source (a partner slug, or "website"), event and channel.
// Nothing here can be tied to a person: no IP address, email, quiz answer or identifier is stored.
const statsKey = (source: string) => `veridian:partner:${source}`;

export type EventStat = { date: string; event: string; medium: string; count: number };

export async function countEvent(source: string, event: string, medium: string): Promise<void> {
  const date = new Date().toLocaleDateString("en-CA", { timeZone: "Europe/London" }); // YYYY-MM-DD
  await r().hincrby(statsKey(source), `${date}|${event}|${medium}`, 1);
}

export const countPartnerEvent = (partner: string, event: PartnerEventName, medium: PartnerMedium): Promise<void> =>
  countEvent(partner, event, medium);

export async function listStats(source: string): Promise<EventStat[]> {
  const raw = await r().hgetall<Record<string, number>>(statsKey(source));
  return Object.entries(raw || {}).map(([field, count]) => {
    const [date, event, medium] = field.split("|");
    return { date, event, medium, count: Number(count) };
  });
}
