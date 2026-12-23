import { createCipheriv, createDecipheriv, randomBytes, randomUUID } from "crypto";
import { INTAKES_KEY, decryptRecord, encryptRecord, intakeKey, r, type IntakeFile, type IntakeRecord } from "@/lib/intakeStore";

/**
 * Results files a patient attaches to their health form. Each is encrypted here with
 * the same key as the form answers, so the Redis host only ever holds ciphertext, and
 * is split up because the host limits how much one request can carry.
 *
 * Total is held under 10 MB because Next.js cuts off larger request bodies in proxy.ts.
 */
export const MAX_FILES = 4;
export const MAX_FILE_BYTES = 4 * 1024 * 1024;
export const MAX_TOTAL_BYTES = 8 * 1024 * 1024;
const CHUNK = 600_000;

const fileKey = (id: string) => `veridian:intake-file:${id}`;

/** What the file really is, from its first bytes. The name and declared type are not trusted. */
export function sniffType(b: Buffer): "application/pdf" | "image/jpeg" | "image/png" | null {
  if (b.subarray(0, 5).toString("latin1") === "%PDF-") return "application/pdf";
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  return null;
}

const EXT = { "application/pdf": "pdf", "image/jpeg": "jpg", "image/png": "png" } as const;

function seal(data: Buffer, id: string): string {
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", intakeKey(), iv);
  c.setAAD(Buffer.from(id)); // a stored file cannot be swapped for another one
  const body = Buffer.concat([c.update(data), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), body]).toString("base64");
}

function open(sealed: string, id: string): Buffer {
  const b = Buffer.from(sealed, "base64");
  const d = createDecipheriv("aes-256-gcm", intakeKey(), b.subarray(0, 12));
  d.setAAD(Buffer.from(id));
  d.setAuthTag(b.subarray(12, 28));
  return Buffer.concat([d.update(b.subarray(28)), d.final()]);
}

async function readSealed(id: string): Promise<string | null> {
  const redis = r();
  const count = Number(await redis.hget(fileKey(id), "chunks"));
  if (!count) return null;
  const parts = await Promise.all(Array.from({ length: count }, (_, i) => redis.hget<string>(fileKey(id), `c${i}`)));
  // Chunks carry a leading dot so the client never mistakes base64 for a number.
  return parts.every((p) => typeof p === "string") ? parts.map((p) => p!.slice(1)).join("") : null;
}

/** Saves one file and reads it back. Throws unless the stored copy matches. */
export async function saveIntakeFile(name: string, data: Buffer): Promise<IntakeFile> {
  const type = sniffType(data);
  if (!type) throw new Error("Unsupported file type");
  if (data.length > MAX_FILE_BYTES) throw new Error("File too large");
  const id = randomUUID();
  const sealed = seal(data, id);
  const redis = r();
  const chunks = Math.ceil(sealed.length / CHUNK);
  try {
    for (let i = 0; i < chunks; i++) {
      await redis.hset(fileKey(id), { [`c${i}`]: `.${sealed.slice(i * CHUNK, (i + 1) * CHUNK)}` });
    }
    await redis.hset(fileKey(id), { chunks });
    const back = await readSealed(id);
    if (!back || !open(back, id).equals(data)) throw new Error("File did not read back after saving");
  } catch (err) {
    await redis.del(fileKey(id)).catch(() => {});
    throw err;
  }
  const base = name.replace(/\.[^.]*$/, "").replace(/[^A-Za-z0-9 _-]/g, "").trim().slice(0, 60) || "results";
  return { id, name: `${base}.${EXT[type]}`, type, bytes: data.length };
}

/** Removes a stored file that no record points to. Never throws. */
export const discardIntakeFile = (id: string) => r().del(fileKey(id)).catch(() => 0);

async function findRecord(intakeId: string): Promise<IntakeRecord | null> {
  const raw = await r().hget<string>(INTAKES_KEY, intakeId);
  return raw ? decryptRecord(raw) : null;
}

export async function readIntakeFile(intakeId: string, fileId: string): Promise<{ file: IntakeFile; data: Buffer } | null> {
  const file = (await findRecord(intakeId))?.files?.find((f) => f.id === fileId);
  if (!file) return null;
  const sealed = await readSealed(fileId);
  return sealed ? { file, data: open(sealed, fileId) } : null;
}

/** Deletes one file for good and takes it off the patient's record. */
export async function deleteIntakeFile(intakeId: string, fileId: string): Promise<boolean> {
  const record = await findRecord(intakeId);
  if (!record?.files?.some((f) => f.id === fileId)) return false;
  await r().del(fileKey(fileId));
  const next: IntakeRecord = { ...record, files: record.files.filter((f) => f.id !== fileId) };
  await r().hset(INTAKES_KEY, { [intakeId]: encryptRecord(next) });
  return true;
}
