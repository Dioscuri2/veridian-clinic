import { NextRequest, NextResponse } from "next/server";
import { saveWaMessage } from "@/lib/waStore";

const VERIFY_TOKEN = (process.env.WHATSAPP_VERIFY_TOKEN || "").trim();
// Stripped, not just trimmed: a newline pasted into the middle of a Railway
// value makes Headers.append throw "invalid header value", which killed this
// entire handler and silently lost the patient's message.
const WA_TOKEN = (process.env.WHATSAPP_ACCESS_TOKEN || "").replace(/\s/g, "");
const DISCORD_WEBHOOK = (process.env.DISCORD_WEBHOOK_VERIDIAN || "").replace(/^"|"$/g, "").trim();

// ── GET, Meta webhook verification handshake ────────────────────────────────
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  if (mode === "subscribe" && token === VERIFY_TOKEN && challenge) {
    return new NextResponse(challenge, { status: 200 });
  }
  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}

// ── POST, incoming WhatsApp messages ────────────────────────────────────────
export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const entry = (body as any)?.entry?.[0];
  const changes = entry?.changes?.[0];
  const value = changes?.value;
  const messages: any[] = value?.messages ?? [];

  if (!messages.length) {
    return NextResponse.json({ status: "no_messages" });
  }

  for (const msg of messages) {
    const from = msg.from as string;
    const msgId = msg.id as string;
    const type = msg.type as string;
    const text = msg.text?.body as string | undefined;
    const contact = value?.contacts?.[0];
    const senderName = contact?.profile?.name ?? from;
    const timestamp = new Date(Number(msg.timestamp) * 1000).toISOString();

    // Order matters. Store and alert first, acknowledge second: a patient's
    // message must survive even if every outbound call fails. Each step is
    // isolated so one failure cannot swallow the message, which is exactly
    // what happened while the access token held a newline.

    // 1. Persist, encrypted, for the admin inbox
    try {
      await saveWaMessage({ id: msgId, from, name: senderName, type, text, timestamp });
    } catch (err) {
      console.error("whatsapp: store write failed", err instanceof Error ? err.message : "unknown error");
    }

    // 2. Discord alert
    if (DISCORD_WEBHOOK) {
      try {
        await notifyDiscord();
      } catch (err) {
        console.error("whatsapp: discord alert failed", err);
      }
    }

    // 3. Auto-reply acknowledgement
    if (WA_TOKEN && (type === "text" || type === "image" || type === "audio")) {
      try {
        await sendWhatsAppReply(from, msgId,
          "Thanks for messaging Veridian Clinic. Dr Taiwo will reply personally, usually within a few hours. Appointments run Monday, Wednesday and Friday, 10:00 to 14:00 and 19:00 to 21:00, and evening slots are available. If this is a medical emergency please call 999, or 111 if you are unsure and it is not an emergency."
        );
      } catch (err) {
        console.error("whatsapp: auto-reply failed", err);
      }
    }

    console.log(JSON.stringify({
      event: "whatsapp_message",
      type, timestamp, msgId, // no sender or message text: host logs are not a clinical record
    }));
  }

  return NextResponse.json({ status: "ok" });
}

// ── Helpers ──────────────────────────────────────────────────────────────────

async function sendWhatsAppReply(to: string, replyToId: string, bodyText: string) {
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!phoneNumberId || !WA_TOKEN) return;

  await fetch(`https://graph.facebook.com/v19.0/${phoneNumberId}/messages`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${WA_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to,
      context: { message_id: replyToId },
      type: "text",
      text: { body: bodyText },
    }),
  }).catch(() => null);
}

// Says only that a message arrived: names, numbers and message text never go to Discord.
async function notifyDiscord() {
  await fetch(DISCORD_WEBHOOK, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content: "A new WhatsApp message has arrived. Read it at veridianclinic.com/admin." }),
  }).catch(() => null);
}
