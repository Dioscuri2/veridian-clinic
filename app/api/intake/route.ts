import { NextRequest, NextResponse } from "next/server";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { cancelIntakeReminders } from "@/lib/intakeSequence";
import { verifyAdminRequest } from "@/lib/adminAuth";
import { saveIntake, type IntakeFile } from "@/lib/intakeStore";
import { MAX_FILES, MAX_FILE_BYTES, MAX_TOTAL_BYTES, discardIntakeFile, saveIntakeFile, sniffType } from "@/lib/intakeFiles";
import { BOOKED_FOR, REVIEW_BOOKING, answersText, cleanAnswers, type ReviewAnswers } from "@/lib/intakeQuestions";

const BREVO_API_KEY = process.env.BREVO_API_KEY || "";
// Some env values are stored with literal quotes around them, which makes
// fetch() throw "Failed to parse URL". Strip them rather than trusting config.
const DISCORD_WEBHOOK = (process.env.DISCORD_WEBHOOK_VERIDIAN || "").trim().replace(/^["']|["']$/g, "");
const INTAKES_ADMIN_URL = "https://veridianclinic.com/admin/intakes";

interface IntakeFields {
  name: string;
  email: string;
  phone: string;
  dob: string;
  sexAtBirth: string;
  address: string;
  medications: string;
  allergies: string;
  conditions: string;
  symptoms: string;
  pregnancy: string;
  recentTests: string;
  smoking: string;
  alcohol: string;
  gpPractice: string;
  gpConsent: string;
  notes: string;
  recordingUrl: string;
  bookedFor: string;
  results: string;
  review: ReviewAnswers;
}

function ageFromDob(dob: string): string {
  const d = new Date(dob);
  if (isNaN(d.getTime())) return "";
  const now = new Date();
  let a = now.getFullYear() - d.getFullYear();
  const m = now.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < d.getDate())) a--;
  if (a < 0 || a > 130) return "";
  return String(a);
}

function orNone(v: string, fallback = "Not stated"): string {
  return v && v.trim() ? v.trim() : fallback;
}

// Plain text, deliberately unstyled, so it can be copied straight into the
// scribe (Heidi) as pre-consultation context without carrying HTML across.
function buildScribeBlock(f: IntakeFields, filesNote = ""): string {
  const age = ageFromDob(f.dob);
  const lines = [
    "PRE-CONSULTATION CONTEXT",
    `Booked: ${orNone(f.bookedFor)}`,
    `Name: ${f.name}`,
    `DOB: ${orNone(f.dob, "not given")}${age ? `  (age ${age})` : ""}`,
    `Sex at birth: ${orNone(f.sexAtBirth)}`,
    `Contact: ${f.phone || "no phone given"} / ${f.email}`,
    `Address: ${orNone(f.address, "not given")}`,
    "",
    "PRESENTING CONCERN",
    orNone(f.symptoms, "not given"),
    "",
    "PAST MEDICAL HISTORY",
    orNone(f.conditions, "none stated"),
    "",
    "CURRENT MEDICATION",
    orNone(f.medications, "none stated"),
    "",
    "ALLERGIES",
    orNone(f.allergies, "NOT ANSWERED - ask before prescribing"),
    "",
    "PREGNANCY / BREASTFEEDING",
    orNone(f.pregnancy),
    "",
    "SOCIAL",
    `Smoking: ${orNone(f.smoking)}`,
    `Alcohol: ${orNone(f.alcohol)}`,
    "",
    "RECENT BLOODS (last 12 months)",
    orNone(f.recentTests),
    ...(f.results ? ["Results typed by the patient:", f.results] : []),
    ...(filesNote ? [filesNote] : []),
    ...(f.bookedFor === REVIEW_BOOKING ? answersText(f.review) : []),
    "",
    "NHS GP",
    `${orNone(f.gpPractice, "not given")}`,
    `Consent to share consultation summary with NHS GP: ${orNone(f.gpConsent, "not answered")}`,
    "",
    "PATIENT'S OWN ADDITIONAL NOTES",
    orNone(f.notes, "none"),
  ];
  if (f.recordingUrl) {
    lines.push("", "VOICE/VIDEO RECORDING", f.recordingUrl);
  }
  return lines.join("\n");
}

// Sent only when the record store is down. CONTACT DETAILS ONLY, never the
// answers: health information is not put in an email. The patient is told to
// submit again, and this lets the clinic chase them if they do not.
async function sendNotSavedNotice(f: IntakeFields) {
  if (!BREVO_API_KEY) return;
  try {
    await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      signal: AbortSignal.timeout(8000),
      headers: { accept: "application/json", "content-type": "application/json", "api-key": BREVO_API_KEY },
      body: JSON.stringify({
        sender: { name: "Veridian Intake", email: "support@veridianclinic.com" },
        to: [{ email: "support@veridianclinic.com", name: "Dr Tosin Taiwo" }],
        subject: "A health form could not be saved",
        textContent: `A patient tried to send their health form and it could not be saved. They were asked to try again. If no form arrives, contact them.\n\nName: ${f.name}\nEmail: ${f.email}\nPhone: ${f.phone || "not given"}\n\nNo answers are included in this email.`,
        tags: ["clinical-intake"],
      }),
    });
  } catch (err) {
    console.error("[api/intake] not-saved notice failed:", err instanceof Error ? err.message : "unknown error");
  }
}

// Sent once the record is saved. DELIBERATELY CONTENT FREE: no name, no
// answers. The clinical detail lives in the record store, not in a mailbox.
// Best effort, because the intake is already safe by the time this runs.
async function sendSavedNotice() {
  if (!BREVO_API_KEY) return;
  try {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      signal: AbortSignal.timeout(8000),
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        "api-key": BREVO_API_KEY,
      },
      body: JSON.stringify({
        sender: { name: "Veridian Intake", email: "support@veridianclinic.com" },
        to: [{ email: "support@veridianclinic.com", name: "Dr Tosin Taiwo" }],
        subject: "New clinical intake saved",
        textContent: `A patient has submitted a clinical intake and it has been saved.\n\nRead or download it: ${INTAKES_ADMIN_URL}\n\nThis message carries no patient details on purpose.`,
        tags: ["clinical-intake-notice"],
      }),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error(`[api/intake] saved-notice email rejected (${res.status}), intake is saved regardless: ${detail.slice(0, 200)}`);
    }
  } catch (err) {
    console.error("[api/intake] saved-notice email failed, intake is saved regardless:", err);
  }
}

type AlertKind = "saved" | "failed";

const ALERTS: Record<AlertKind, { title: string; description: string; color: number }> = {
  saved: {
    title: "New clinical intake saved",
    description: `A patient intake has been saved. Read or download it at ${INTAKES_ADMIN_URL}. No patient data is sent to Discord.`,
    color: 0xc8a84b,
  },
  failed: {
    title: "A clinical intake FAILED to submit",
    description:
      "A patient completed the intake form but it could not be saved. They were told to try again. Nothing was stored, and their contact details only were emailed to support@veridianclinic.com. Check the server logs. No patient data is sent to Discord.",
    color: 0x7a1616,
  },
};

// Best effort only. A staff alert must never be able to fail a patient's
// submission, which is exactly what a malformed webhook URL did.
async function pingDiscord(kind: AlertKind) {
  if (!DISCORD_WEBHOOK) return;
  try {
    await postDiscord(kind);
  } catch (err) {
    console.error("[api/intake] Discord alert failed (submission unaffected):", err);
  }
}

// DELIBERATELY CONTENT FREE. Discord is a US third party and this is
// special-category health data, which /intake promises stays with the treating
// clinician. The alert says only what happened. Never add patient
// name, email, DOB or symptoms back into this payload.
async function postDiscord(kind: AlertKind) {
  const { title, description, color } = ALERTS[kind];
  await fetch(DISCORD_WEBHOOK, {
    method: "POST",
    signal: AbortSignal.timeout(8000),
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      embeds: [{ title, description, color, timestamp: new Date().toISOString() }],
    }),
  });
}

export async function POST(request: NextRequest) {
  // True once a real patient submission has passed validation and the bot
  // check. Only then is a failure worth a staff alert.
  let accepted = false;
  try {
    // The form posts multipart so results files travel with it. Plain JSON still works.
    let body: Record<string, unknown>;
    let uploads: File[] = [];
    if ((request.headers.get("content-type") || "").includes("multipart/form-data")) {
      const form = await request.formData();
      body = JSON.parse(String(form.get("answers") || "{}"));
      uploads = form.getAll("files").filter((x): x is File => x instanceof File && x.size > 0);
    } else {
      body = await request.json();
    }
    const {
      name, email, phone, dob, sexAtBirth, address,
      medications, allergies, conditions, symptoms, pregnancy,
      recentTests, smoking, alcohol, gpPractice, gpConsent,
      notes, recordingUrl, turnstileToken, bookedFor, results, review,
    } = body as Record<string, string | undefined> & { review?: unknown };

    if (!name?.trim() || !email?.trim() || !symptoms?.trim()) {
      return NextResponse.json({ error: "Name, email and reason for booking are required." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((email as string).trim())) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    // Prescribing safely needs an explicit allergy answer. "None known" counts;
    // silence does not, so this is required rather than optional.
    if (!allergies?.trim()) {
      return NextResponse.json({ error: "Please answer the allergies question. Write 'None known' if you have none." }, { status: 400 });
    }
    if (!phone?.trim()) {
      return NextResponse.json({ error: "A contact phone number is required so Dr Taiwo can reach you." }, { status: 400 });
    }

    if (uploads.length > MAX_FILES || uploads.some((u) => u.size > MAX_FILE_BYTES) || uploads.reduce((n, u) => n + u.size, 0) > MAX_TOTAL_BYTES) {
      return NextResponse.json({ error: `Please attach up to ${MAX_FILES} files, no more than 4 MB each and 8 MB in total.` }, { status: 400 });
    }
    const buffers = await Promise.all(uploads.map(async (u) => ({ name: u.name, data: Buffer.from(await u.arrayBuffer()) })));
    if (buffers.some((b) => !sniffType(b.data))) {
      return NextResponse.json({ error: "Results files must be a PDF, JPG or PNG." }, { status: 400 });
    }

    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    const turnstileOk = await verifyTurnstileToken(turnstileToken || "", ip);
    if (!turnstileOk) {
      return NextResponse.json({ error: "Security check failed. Please refresh and try again." }, { status: 400 });
    }
    accepted = true;

    const t = (v: unknown) => ((v as string) || "").trim();
    const fields: IntakeFields = {
      name: t(name),
      email: t(email).toLowerCase(),
      phone: t(phone),
      dob: t(dob),
      sexAtBirth: t(sexAtBirth),
      address: t(address),
      medications: t(medications),
      allergies: t(allergies),
      conditions: t(conditions),
      symptoms: t(symptoms),
      pregnancy: t(pregnancy),
      recentTests: t(recentTests),
      smoking: t(smoking),
      alcohol: t(alcohol),
      gpPractice: t(gpPractice),
      gpConsent: t(gpConsent),
      notes: t(notes),
      recordingUrl: t(recordingUrl),
      bookedFor: BOOKED_FOR.find((b) => b === bookedFor) ?? "",
      results: t(results).slice(0, 4000),
      review: cleanAnswers(review),
    };

    // SAVE FIRST. Alerts go out only after the record is confirmed stored, so
    // an alert can never again announce an intake that nobody can read.
    // Files go in just before the record that lists them. A file that fails to save
    // never blocks the answers; the patient and the record are both told.
    const files: IntakeFile[] = [];
    for (const b of buffers) {
      try {
        files.push(await saveIntakeFile(b.name, b.data));
      } catch (fileErr) {
        console.error("[api/intake] results file not saved:", fileErr instanceof Error ? fileErr.message : fileErr);
      }
    }
    const filesNote = buffers.length
      ? `Results files attached: ${files.length} of ${buffers.length} saved${files.length < buffers.length ? " - ASK THE PATIENT TO SEND THE REST" : ""}`
      : "";
    const text = buildScribeBlock(fields, filesNote);
    let reference = "";
    try {
      const saved = await saveIntake({ name: fields.name, email: fields.email, text, ...(files.length ? { files } : {}) });
      reference = saved.id;
    } catch (storeErr) {
      // Files without a record would be unreachable, so remove them.
      await Promise.all(files.map((x) => discardIntakeFile(x.id)));
      // The answers are not emailed. The clinic gets contact details only, and the
      // throw below tells the patient to submit again.
      await sendNotSavedNotice(fields);
      throw storeErr;
    }

    await Promise.all([sendSavedNotice(), pingDiscord("saved")]);

    // Form is in, so stop chasing them.
    await cancelIntakeReminders(fields.email);

    // The patient gets their own copy back on screen, to read and download.
    return NextResponse.json({ ok: true, reference, record: text, filesNotSaved: buffers.length - (reference ? files.length : 0) });
  } catch (err) {
    // Was a bare catch, which is how a hard failure here stayed invisible.
    console.error("[api/intake] submit failed:", err);
    if (accepted) await pingDiscord("failed");
    // Patients only ever see the generic line. The cause is appended for an
    // authenticated admin so this never has to be debugged blind again.
    const detail = verifyAdminRequest(request)
      ? ` [${err instanceof Error ? `${err.name}: ${err.message}` : String(err)}]`
      : "";
    return NextResponse.json(
      { error: `Unable to submit. Please try again.${detail}` },
      { status: 500 }
    );
  }
}
