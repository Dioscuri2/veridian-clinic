import { NextRequest, NextResponse } from "next/server";
import { SITE_CHANNELS, SITE_EVENTS } from "@/data/siteEvents";
import { countEvent } from "@/lib/partnerStats";

export async function POST(request: NextRequest) {
  const payload = await request.json().catch(() => null);
  const event = SITE_EVENTS.find((e) => e === payload?.event);
  if (!event) return NextResponse.json({ error: "Unknown event" }, { status: 400 });

  try {
    await countEvent("website", event, SITE_CHANNELS.find((c) => c === payload.channel) ?? "unknown");
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[site-event] count failed:", err);
    return NextResponse.json({ error: "Not counted" }, { status: 500 });
  }
}
