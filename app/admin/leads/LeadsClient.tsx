"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

interface Lead {
  id: string;
  createdAt: string;
  source: string;
  email: string;
  firstName?: string;
  phone?: string;
  data: Record<string, unknown>;
}

type State = "loading" | "ready" | "error";

const gold = "#c8a84b";
const btn: React.CSSProperties = {
  padding: "8px 16px",
  background: "transparent",
  color: gold,
  border: "1px solid rgba(200,168,75,.5)",
  fontSize: ".8rem",
  cursor: "pointer",
  fontFamily: "Georgia, serif",
};
const th: React.CSSProperties = { textAlign: "left", padding: "10px 12px", color: gold, fontSize: ".72rem", letterSpacing: ".1em", textTransform: "uppercase", borderBottom: "1px solid rgba(246,241,232,.2)" };
const td: React.CSSProperties = { padding: "10px 12px", color: "#f6f1e8", fontSize: ".82rem", verticalAlign: "top", borderBottom: "1px solid rgba(246,241,232,.08)" };

function when(iso: string) {
  return new Date(iso).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/London" });
}

// Compact one-line view of the form-specific fields.
function summary(data: Record<string, unknown>) {
  return Object.entries(data)
    .filter(([, v]) => v !== "" && v !== null && v !== undefined)
    .map(([k, v]) => `${k}: ${typeof v === "object" ? JSON.stringify(v) : String(v)}`)
    .join(", ");
}

function csvCell(v: string) {
  return `"${v.replace(/"/g, '""')}"`;
}

function downloadCsv(leads: Lead[]) {
  const rows = [["Date", "Source", "First name", "Email", "Phone", "Details", "Reference"]].concat(
    leads.map((l) => [l.createdAt, l.source, l.firstName || "", l.email, l.phone || "", JSON.stringify(l.data), l.id]),
  );
  const csv = rows.map((row) => row.map(csvCell).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `veridian-leads-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function LeadsClient() {
  const [state, setState] = useState<State>("loading");
  const [err, setErr] = useState("");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [unreadable, setUnreadable] = useState(0);
  const [source, setSource] = useState("all");

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/leads", { cache: "no-store" });
        if (res.status === 401) {
          window.location.href = "/admin/login";
          return;
        }
        const data = await res.json();
        if (!res.ok) {
          setErr(data?.error || "Could not load leads.");
          setState("error");
          return;
        }
        setLeads(data.leads || []);
        setUnreadable(data.unreadable || 0);
        setState("ready");
      } catch {
        setErr("Could not load leads. Please refresh.");
        setState("error");
      }
    })();
  }, []);

  const sources = Array.from(new Set(leads.map((l) => l.source))).sort();
  const shown = source === "all" ? leads : leads.filter((l) => l.source === source);

  return (
    <main style={{ minHeight: "100vh", background: "#2c2a26", padding: "40px 20px", fontFamily: "Georgia, serif" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <Link href="/admin" style={{ fontSize: ".78rem", color: gold, textDecoration: "none", letterSpacing: ".1em", textTransform: "uppercase" }}>
          &larr; Admin
        </Link>

        <h1 style={{ fontSize: "1.9rem", fontWeight: 500, color: "#f6f1e8", margin: "16px 0 8px" }}>Leads</h1>
        <p style={{ fontSize: ".82rem", color: "rgba(246,241,232,.5)", lineHeight: 1.8, maxWidth: 660 }}>
          Everyone who has left their details on the website (quiz, newsletter, guides, booking enquiries),
          newest first. Each lead is saved here before it goes to the email service.
        </p>

        {state === "loading" && <p style={{ marginTop: 28, color: "rgba(246,241,232,.6)", fontSize: ".9rem" }}>Loading...</p>}

        {state === "error" && (
          <p style={{ marginTop: 20, padding: "14px 18px", background: "rgba(122,22,22,.2)", border: "1px solid rgba(122,22,22,.5)", color: "#ff9b9b", fontSize: ".88rem" }}>
            {err}
          </p>
        )}

        {state === "ready" && unreadable > 0 && (
          <p style={{ marginTop: 20, padding: "14px 18px", background: "rgba(122,22,22,.2)", border: "1px solid rgba(122,22,22,.5)", color: "#ff9b9b", fontSize: ".88rem", lineHeight: 1.7 }}>
            {unreadable} saved {unreadable === 1 ? "lead" : "leads"} cannot be opened. They were saved
            under a previous admin password. Nothing has been deleted.
          </p>
        )}

        {state === "ready" && leads.length === 0 && (
          <p style={{ marginTop: 28, color: "rgba(246,241,232,.6)", fontSize: ".9rem" }}>No leads have been saved yet.</p>
        )}

        {state === "ready" && leads.length > 0 && (
          <>
            <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", margin: "24px 0 12px" }}>
              <select value={source} onChange={(e) => setSource(e.target.value)}
                style={{ padding: "8px 12px", background: "rgba(246,241,232,.06)", border: "1px solid rgba(246,241,232,.2)", color: "#f6f1e8", fontSize: ".85rem", fontFamily: "Georgia, serif" }}>
                <option value="all">All sources ({leads.length})</option>
                {sources.map((s) => (
                  <option key={s} value={s}>{s} ({leads.filter((l) => l.source === s).length})</option>
                ))}
              </select>
              <button style={{ ...btn, background: gold, color: "#2c2a26", fontWeight: 600 }} onClick={() => downloadCsv(shown)}>
                Download CSV
              </button>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 760 }}>
                <thead>
                  <tr>
                    <th style={th}>Date</th>
                    <th style={th}>Source</th>
                    <th style={th}>Name</th>
                    <th style={th}>Email</th>
                    <th style={th}>Phone</th>
                    <th style={th}>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {shown.map((l) => (
                    <tr key={l.id}>
                      <td style={{ ...td, whiteSpace: "nowrap" }}>{when(l.createdAt)}</td>
                      <td style={td}>{l.source}</td>
                      <td style={td}>{l.firstName || ""}</td>
                      <td style={{ ...td, wordBreak: "break-all" }}>{l.email}</td>
                      <td style={{ ...td, whiteSpace: "nowrap" }}>{l.phone || ""}</td>
                      <td style={{ ...td, color: "rgba(246,241,232,.7)", fontSize: ".76rem", wordBreak: "break-word" }}>{summary(l.data)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
