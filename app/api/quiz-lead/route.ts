import { NextRequest, NextResponse } from "next/server";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { scheduleQuizSequence } from "@/lib/quizEmailSequence";
import { saveLead } from "@/lib/leadStore";
import { visiblePartner } from "@/data/partners";

const BREVO_API_KEY = process.env.BREVO_API_KEY || "";
const BREVO_BASE_URL = "https://api.brevo.com/v3";
const LIST_NAME = process.env.BREVO_NEWSLETTER_LIST_NAME || "Veridian Leads";
const DISCORD_WEBHOOK = process.env.DISCORD_WEBHOOK_VERIDIAN || "";

async function pingDiscord(message: string) {
  if (!DISCORD_WEBHOOK) return;
  await fetch(DISCORD_WEBHOOK, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content: message }),
  }).catch(() => {});
}

async function fetchBrevo(pathname: string, init: RequestInit = {}) {
  return fetch(`${BREVO_BASE_URL}${pathname}`, {
    ...init,
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      "api-key": BREVO_API_KEY,
      ...(init.headers || {}),
    },
  });
}

async function ensureBrevoList(listName: string): Promise<number | null> {
  if (!BREVO_API_KEY) return null;
  const res = await fetchBrevo("/contacts/lists?limit=50&offset=0");
  if (!res.ok) return null;
  const data = await res.json();
  const existing = Array.isArray(data?.lists)
    ? data.lists.find((l: { id: number; name: string }) => l.name === listName)
    : null;
  if (existing?.id) return existing.id;
  const create = await fetchBrevo("/contacts/lists", {
    method: "POST",
    body: JSON.stringify({ name: listName, folderId: 1 }),
  });
  if (!create.ok) return null;
  const created = await create.json();
  return created?.id ?? null;
}

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    const email = (payload.email || "").trim().toLowerCase();
    const firstName = (payload.firstName || "").trim();
    const mAge = Number(payload.mAge || 0);
    const band = (payload.band || "drifting") as string;
    const delta = Number(payload.delta || 0);
    const weakest = typeof payload.weakest === "string" ? payload.weakest : "";
    const chrono = Number(payload.chrono || 0);
    const consent = payload.consent === true;
    const marketing = payload.marketing === true;
    const partner = visiblePartner(payload.partner);
    // Per-factor year contributions from the quiz. The raw answers are not sent
    // to this endpoint, but each score maps back to one answer band.
    const domainScores: Record<string, number> = {};
    for (const [k, f] of [["waist", "fw"], ["energy", "fe"], ["sleep", "fs"], ["stress", "fst"], ["activity", "fa"], ["diet", "fd"], ["gut", "fg"]] as const) {
      if (Number.isFinite(Number(payload[f])) && payload[f] !== undefined) domainScores[k] = Number(payload[f]);
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    // Quiz answers are special-category health data: explicit consent is required to store them.
    if (!consent) {
      return NextResponse.json({ error: "Please tick the consent box so we can store your answers and email your result." }, { status: 400 });
    }

    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    const turnstileOk = await verifyTurnstileToken(payload.turnstileToken || "", ip);
    if (!turnstileOk) {
      return NextResponse.json({ error: "Security check failed. Please refresh and try again." }, { status: 400 });
    }

    // SAVE FIRST, to the clinic's own store, before Brevo.
    const saved = await saveLead({
      source: "quiz-result-gate",
      email,
      firstName,
      data: { ...(partner ? { partner: partner.slug } : {}), mAge, chrono, delta, band, weakest, domainScores, consent, marketing, consentAt: new Date().toISOString() },
    });

    // A Brevo network failure must not fail the request: the lead is already saved above.
    const listId = await ensureBrevoList(LIST_NAME).catch(() => null);
    let stored = false;
    if (listId && marketing) {
      const contactRes = await fetchBrevo("/contacts", {
        method: "POST",
        body: JSON.stringify({
          email,
          listIds: [listId],
          updateEnabled: true,
          attributes: {
            FIRSTNAME: firstName,
            SOURCE: "quiz-result-gate",
            LIST: "newsletter",
            METABOLICAGE: mAge || "",
            RESULTBAND: band,
            QUIZSCORE: delta || "",
            JOINDATE: new Date().toISOString().split("T")[0],
          },
        }),
      }).catch(() => null);
      // Brevo returns 201 on create and 204 on update, both count as stored
      stored = !!contactRes?.ok;
    }
    // Discord alerts carry no email, name or result: patient data never goes to Discord.
    if (marketing && !stored) {
      await pingDiscord(
        saved.ok
          ? "⚠️ A quiz lead is saved in the clinic's lead list (veridianclinic.com/admin/leads) but Brevo failed. Add it to Brevo by hand."
          : "⚠️ A quiz lead was NOT saved to Brevo or the lead list. Check the Railway logs for /api/quiz-lead.",
      );
    }
    if (!saved.ok) console.error("quiz-lead: lead store save failed");

    scheduleQuizSequence(email, firstName, mAge, band, delta, marketing, partner, domainScores).catch(() =>
      pingDiscord("⚠️ A quiz email sequence failed to schedule. Check the Railway logs for /api/quiz-lead."),
    );

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to process." },
      { status: 500 },
    );
  }
}
