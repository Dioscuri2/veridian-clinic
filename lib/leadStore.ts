import { randomUUID } from "crypto";
import { decryptRecord, encryptRecord, r } from "@/lib/intakeStore";

// The clinic's own record of every website lead (quiz, newsletter, guides,
// booking enquiries). Brevo is a mailing tool, not the system of record: each
// lead endpoint calls saveLead BEFORE Brevo, so a Brevo outage (it refused
// Railway's IP in Nov 2026) can no longer lose a lead. Same Upstash client and
// AES-256-GCM encryption as the intake store, in its own hash.
const LEADS_KEY = "veridian:leads";

export interface LeadRecord {
  id: string;
  createdAt: string; // ISO
  source: string; // which form
  email: string;
  firstName?: string;
  phone?: string;
  data: Record<string, unknown>; // form-specific fields
}

export type SaveLeadResult = { ok: true; id: string } | { ok: false; reason: string };

// Never throws: a lead form must not break because the store is down.
export async function saveLead(
  lead: Pick<LeadRecord, "source" | "email" | "firstName" | "phone"> & { data?: Record<string, unknown> },
): Promise<SaveLeadResult> {
  try {
    const record: LeadRecord = {
      id: randomUUID(),
      createdAt: new Date().toISOString(),
      source: lead.source,
      email: lead.email,
      ...(lead.firstName ? { firstName: lead.firstName } : {}),
      ...(lead.phone ? { phone: lead.phone } : {}),
      data: lead.data ?? {},
    };
    const redis = r();
    await redis.hset(LEADS_KEY, { [record.id]: encryptRecord(record) });
    // Read it back. "Saved" is only true once the store returns what we wrote.
    const check = await redis.hget<string>(LEADS_KEY, record.id);
    if (!check || decryptRecord<LeadRecord>(check).id !== record.id) {
      return { ok: false, reason: "Lead did not read back after saving" };
    }
    return { ok: true, id: record.id };
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    console.error("[leadStore] save failed:", reason);
    return { ok: false, reason };
  }
}

export async function listLeads(): Promise<{ leads: LeadRecord[]; unreadable: number }> {
  const raw = await r().hgetall<Record<string, string>>(LEADS_KEY);
  const leads: LeadRecord[] = [];
  let unreadable = 0;
  for (const value of Object.values(raw || {})) {
    try {
      leads.push(decryptRecord<LeadRecord>(value));
    } catch {
      unreadable++;
    }
  }
  leads.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return { leads, unreadable };
}
