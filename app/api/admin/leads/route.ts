import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/adminAuth";
import { listLeads } from "@/lib/leadStore";

export const dynamic = "force-dynamic";

// Every saved website lead, newest first. Read by /admin/leads.
export async function GET(request: NextRequest) {
  if (!verifyAdminRequest(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { leads, unreadable } = await listLeads();
    return NextResponse.json({ ok: true, unreadable, leads }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[admin/leads] list failed:", err);
    return NextResponse.json(
      { error: `Could not load leads. ${err instanceof Error ? err.message : String(err)}` },
      { status: 500 },
    );
  }
}
