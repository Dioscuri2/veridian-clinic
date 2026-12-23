import { NextRequest, NextResponse } from "next/server";
import { PARTNER_EVENTS, toPartnerMedium, visiblePartner } from "@/data/partners";
import { countPartnerEvent } from "@/lib/partnerStats";

export async function POST(request: NextRequest) {
  const payload = await request.json().catch(() => null);
  const partner = visiblePartner(payload?.partner);
  const event = PARTNER_EVENTS.find((e) => e === payload?.event);
  if (!partner || !event) return NextResponse.json({ error: "Unknown event" }, { status: 400 });

  try {
    await countPartnerEvent(partner.slug, event, toPartnerMedium(payload.medium));
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[partner-event] count failed:", err);
    return NextResponse.json({ error: "Not counted" }, { status: 500 });
  }
}
