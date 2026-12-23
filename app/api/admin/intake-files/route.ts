import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/adminAuth";
import { deleteIntakeFile, readIntakeFile } from "@/lib/intakeFiles";

export const dynamic = "force-dynamic";

const ids = (request: NextRequest) => ({
  intake: request.nextUrl.searchParams.get("intake") || "",
  file: request.nextUrl.searchParams.get("file") || "",
});

// One patient results file, decrypted for the signed-in admin only.
export async function GET(request: NextRequest) {
  if (!verifyAdminRequest(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { intake, file } = ids(request);
  try {
    const found = await readIntakeFile(intake, file);
    if (!found) return NextResponse.json({ error: "File not found." }, { status: 404 });
    return new NextResponse(new Uint8Array(found.data), {
      headers: {
        "Content-Type": found.file.type,
        // Always a download: a patient's file is never opened inside the site.
        "Content-Disposition": `attachment; filename="${found.file.name}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("[admin/intake-files] read failed:", err);
    return NextResponse.json({ error: "Could not open this file." }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!verifyAdminRequest(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { intake, file } = ids(request);
  try {
    const done = await deleteIntakeFile(intake, file);
    return done ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "File not found." }, { status: 404 });
  } catch (err) {
    console.error("[admin/intake-files] delete failed:", err);
    return NextResponse.json({ error: "Could not delete this file." }, { status: 500 });
  }
}
