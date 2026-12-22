import { r } from "@/lib/intakeStore";
import type { PartnerEventName, PartnerMedium } from "@/data/partners";

// Anonymous daily totals per partner, event and channel. Nothing here can be
// tied to a person: no IP address, email, quiz answer or identifier is stored.
const statsKey = (partner: string) => `veridian:partner:${partner}`;

export type PartnerStat = { date: string; event: PartnerEventName; medium: PartnerMedium; count: number };

export async function countPartnerEvent(partner: string, event: PartnerEventName, medium: PartnerMedium): Promise<void> {
  const date = new Date().toLocaleDateString("en-CA", { timeZone: "Europe/London" }); // YYYY-MM-DD
  await r().hincrby(statsKey(partner), `${date}|${event}|${medium}`, 1);
}

export async function listPartnerStats(partner: string): Promise<PartnerStat[]> {
  const raw = await r().hgetall<Record<string, number>>(statsKey(partner));
  return Object.entries(raw || {}).map(([field, count]) => {
    const [date, event, medium] = field.split("|");
    return { date, event: event as PartnerEventName, medium: medium as PartnerMedium, count: Number(count) };
  });
}
