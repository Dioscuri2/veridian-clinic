import { r, encryptRecord, decryptRecord } from "@/lib/intakeStore";

// WhatsApp messages can carry health information, so they are held the same way as
// health forms: encrypted in the app before they reach the store. They used to be
// written as plain text to a GitHub Gist (stopped 2026-12-25).
const WA_KEY = "veridian:wa";

export interface WaMessage {
  id: string; from: string; name: string; type: string; text?: string; timestamp: string;
  replied?: boolean; repliedAt?: string;
}

export async function saveWaMessage(msg: WaMessage): Promise<void> {
  await r().hset(WA_KEY, { [msg.id]: encryptRecord<WaMessage>({ ...msg, replied: false }) });
}

/** Oldest first. A record that cannot be decrypted is skipped, not thrown. */
export async function listWaMessages(): Promise<WaMessage[]> {
  const all = (await r().hgetall<Record<string, string>>(WA_KEY)) || {};
  const out: WaMessage[] = [];
  for (const value of Object.values(all)) {
    try { out.push(decryptRecord<WaMessage>(value)); } catch { /* unreadable: key changed */ }
  }
  return out.sort((a, b) => a.timestamp.localeCompare(b.timestamp));
}

/** True when the message was in this store and is now marked replied. */
export async function markWaReplied(id: string): Promise<boolean> {
  const value = await r().hget<string>(WA_KEY, id);
  if (!value) return false;
  const msg = decryptRecord<WaMessage>(value);
  await r().hset(WA_KEY, { [id]: encryptRecord<WaMessage>({ ...msg, replied: true, repliedAt: new Date().toISOString() }) });
  return true;
}
