import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { PARTNERS, PARTNER_EVENTS } from "@/data/partners";
import { SITE_EVENTS } from "@/data/siteEvents";
import { listStats, type EventStat } from "@/lib/partnerStats";

export const dynamic = "force-dynamic";

const cell: React.CSSProperties = { padding: "10px 12px", textAlign: "left", borderBottom: "1px solid rgba(246,241,232,.12)", fontSize: ".86rem" };

/** One row per month and channel, newest month first. */
function toRows(stats: EventStat[]) {
  const rows = new Map<string, { month: string; medium: string; counts: Record<string, number> }>();
  for (const s of stats) {
    const month = s.date.slice(0, 7);
    const key = `${month}|${s.medium}`;
    const row = rows.get(key) ?? { month, medium: s.medium, counts: {} };
    row.counts[s.event] = (row.counts[s.event] ?? 0) + s.count;
    rows.set(key, row);
  }
  return [...rows.values()].sort((a, b) => b.month.localeCompare(a.month) || a.medium.localeCompare(b.medium));
}

export default async function PartnersPage() {
  const cookieStore = await cookies();
  if (!cookieStore.get("__va")?.value) redirect("/admin/login");

  const sources = await Promise.all(
    [
      { slug: "website", title: "Website", note: "", events: SITE_EVENTS as readonly string[], headings: ["Homepage views", "Review page views", "Questionnaire starts", "Questionnaire completions", "Booking clicks"] },
      ...PARTNERS.map((p) => ({
        slug: p.slug,
        title: p.clubName,
        note: p.approvedOn ? `Live since ${p.approvedOn}. ` : "Not live. The page redirects to the standard Personal Health Review page. ",
        events: PARTNER_EVENTS as readonly string[],
        headings: ["Page views", "Quiz starts", "Quiz completions", "Booking clicks"],
      })),
    ].map(async (s) => ({
      ...s,
      stats: await listStats(s.slug).catch((err) => {
        console.error("[admin/partners] load failed:", err);
        return null;
      }),
    })),
  );

  return (
    <main style={{ minHeight: "100vh", background: "#111009", color: "#f6f1e8", padding: "32px 20px", fontFamily: "Georgia, serif" }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <p><a href="/admin" style={{ color: "#c8a84b", fontSize: ".84rem" }}>Back to admin</a></p>
        {sources.map(({ slug, title, note, events, headings, stats }) => (
          <section key={slug} style={{ marginTop: 28 }}>
            <h1 style={{ fontSize: "1.4rem", fontWeight: 500, marginBottom: 8 }}>{title}</h1>
            <p style={{ fontSize: ".86rem", lineHeight: 1.7, color: "rgba(246,241,232,.7)", marginBottom: 16 }}>
              {note}Counts are page loads and clicks, not people. A booking click is not a paid booking: count those in ThanksDoc.
            </p>
            {stats === null ? (
              <p style={{ color: "#e6a19a" }}>The counts could not be loaded. Check the Railway logs.</p>
            ) : stats.length === 0 ? (
              <p>Nothing counted yet.</p>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr>
                      {["Month", "Channel", ...headings].map((h) => (
                        <th key={h} style={{ ...cell, color: "#c8a84b", fontWeight: 600 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {toRows(stats).map((row) => (
                      <tr key={row.month + row.medium}>
                        <td style={cell}>{row.month}</td>
                        <td style={cell}>{row.medium}</td>
                        {events.map((e) => <td key={e} style={cell}>{row.counts[e] ?? 0}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
      </div>
    </main>
  );
}
