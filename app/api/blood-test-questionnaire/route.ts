import { NextRequest, NextResponse } from "next/server";
import { encryptRecord, r } from "@/lib/intakeStore";

const DISCORD_WEBHOOK = process.env.DISCORD_WEBHOOK_VERIDIAN || "";

// Says only that a form arrived. Patient details and health answers never go to Discord.
async function pingDiscord() {
  if (!DISCORD_WEBHOOK) return;
  await fetch(DISCORD_WEBHOOK, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ content: "A blood test questionnaire has been submitted. It is used when you draft that patient's interpretation at veridianclinic.com/admin." }),
  }).catch(() => {});
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, consent, tier, age, sex, menstrualStatus, topSymptoms, medications, promptedBy, previousResults, primaryGoal } = body;

    if (!email || typeof email !== "string") {
      return NextResponse.json({ error: "email required" }, { status: 400 });
    }

    // Health answers are special-category data: explicit consent is required to store them.
    if (consent !== true) {
      return NextResponse.json({ error: "consent required" }, { status: 400 });
    }

    const key = `veridian:questionnaire:${email.toLowerCase().trim()}`;
    const payload = {
      email: email.toLowerCase().trim(),
      tier: tier || "unknown",
      age: age || "",
      sex: sex || "",
      menstrualStatus: menstrualStatus || "",
      topSymptoms: Array.isArray(topSymptoms) ? topSymptoms : [],
      medications: medications || "",
      promptedBy: promptedBy || "",
      previousResults: previousResults || "",
      primaryGoal: primaryGoal || "",
      submittedAt: new Date().toISOString(),
    };

    await r().set(key, encryptRecord(payload), { ex: 60 * 60 * 24 * 180 }); // 180-day TTL

    pingDiscord().catch(() => {});

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("questionnaire route error", e);
    return NextResponse.json({ error: "internal error" }, { status: 500 });
  }
}
