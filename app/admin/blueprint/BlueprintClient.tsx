"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { noteTemplate, parseNote, type Blueprint } from "@/lib/blueprintNote";

// Everything on this page happens in the browser. The note and the finished report are
// never sent to the server or saved here: file both in the patient's clinical record.

const btn: React.CSSProperties = { padding: "11px 18px", border: "1px solid #0d2818", background: "#fff", color: "#0d2818", fontSize: ".92rem", cursor: "pointer" };

function Report({ b }: { b: Blueprint }) {
  const areas = [
    ["Metabolic health", b.metabolicStatus, b.metabolicNote],
    ["Cardiovascular health", b.cardioStatus, b.cardioNote],
    ["Fitness and strength", b.fitnessStatus, b.fitnessNote],
    ["Sleep and recovery", b.sleepStatus, b.sleepNote],
  ];
  const recs = [1, 2, 3].filter((n) => b[`rec${n}`]).map((n) => [b[`rec${n}`], b[`rec${n}Why`], b[`rec${n}When`]]);
  const tests = [1, 2].filter((n) => b[`test${n}`]).map((n) => [b[`test${n}`], b[`test${n}Why`], b[`test${n}Where`]]);
  const table = (head: string[], rows: (string | undefined)[][], widths: string[]) => (
    <table>
      <colgroup>{widths.map((w, i) => <col key={i} style={{ width: w }} />)}</colgroup>
      <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
      <tbody>{rows.map((row, i) => <tr key={i}>{row.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}</tr>)}</tbody>
    </table>
  );
  return (
    <article className="bp">
      <header>
        <svg viewBox="0 0 40 40" width="34" height="34" fill="none" aria-hidden="true"><circle cx="14" cy="20" r="12" stroke="#0d2818" strokeWidth="3.2" /><circle cx="26" cy="20" r="12" stroke="#c8a84b" strokeWidth="3.2" /></svg>
        <span>VERIDIAN CLINIC</span>
      </header>
      <h1>Your Personal Health Blueprint</h1>
      <p className="quiet">Confidential clinical report</p>
      <dl>
        {[["Name", b.patientName], ["Review date", b.reviewDate], ["Date of birth", b.dob], ["Your GP", b.clinician]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
      <h2>Your health in brief</h2><p>{b.summary}</p>
      <h2>Your health priorities</h2>{table(["Area", "Status", "What we found"], areas, ["25%", "23%", "52%"])}
      <h2>Your risk summary</h2><p>{b.risks}</p>
      <h3>Results we reviewed</h3><p>{b.results}</p>
      <h3>What we could not assess</h3><p>{b.notAssessed}</p>
      <h2>Your recommendations</h2>{table(["What to do", "Why", "When"], recs, ["40%", "41%", "19%"])}
      <h2>Tests worth considering</h2>
      {tests.length ? table(["Test", "Why it may help", "Where you can get it"], tests, ["30%", "38%", "32%"]) : <p>You do not need any further tests at this stage.</p>}
      <p className="quiet">Tests are optional and are not included in the review price. Veridian sells blood tests. You can also ask your NHS GP, use another provider, or decide not to test.</p>
      <h2>Your 90-day plan</h2>{table(["When", "What to do"], [["Days 1 to 30", b.month1], ["Days 31 to 60", b.month2], ["Days 61 to 90", b.month3]], ["22%", "78%"])}
      <h2>Your follow-up</h2><p>{b.followUp}</p>
      <p><strong>Summary sent to your NHS GP:</strong> {b.gpShared}</p>
      <section>
        <h2>When to get help sooner</h2>
        <p><strong>Call 999 for chest pain, breathlessness at rest, sudden face or arm weakness, or slurred speech.</strong></p>
        <p>If you need help today and it is not an emergency, contact your GP surgery or NHS 111. If you have thoughts of harming yourself, call 999 or go to A&amp;E if you are in immediate danger, or call NHS 111 and choose the mental health option.</p>
        <p>If any of your symptoms get worse or new ones appear, do not wait for your next review.</p>
      </section>
      <section>
        <h2>About this report</h2>
        <p>This report is based on a 30-minute video consultation, your questionnaire and the results you shared. You were not physically examined and no new tests were carried out. It cannot rule out every condition.</p>
        <p>It adds to the care you get from your NHS or regular GP and does not replace it. Do not stop or change a prescribed medicine without speaking to the clinician who prescribes it.</p>
        <p>Services run through ThanksDoc&apos;s CQC-registered framework.</p>
      </section>
      <section>
        <h2>Approved by</h2>
        <p>{b.clinician}, GMC number {b.gmc}</p>
        <p className="quiet">Questions about your report? Email support@veridianclinic.com or call 020 3633 9518.</p>
      </section>
    </article>
  );
}

export default function BlueprintClient() {
  const [note, setNote] = useState("");
  const [checked, setChecked] = useState(false);
  const [copied, setCopied] = useState(false);
  const { blueprint, problems } = useMemo(() => parseNote(note), [note]);
  const ready = note.trim() !== "" && problems.length === 0;

  async function copyTemplate() {
    await navigator.clipboard.writeText(noteTemplate());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function print() {
    const before = document.title;
    document.title = `Personal Health Blueprint ${blueprint.patientName} ${blueprint.reviewDate.replace(/\//g, "-")}`;
    window.print();
    document.title = before;
  }

  return (
    <main style={{ minHeight: "100vh", background: "#ede5d4", padding: "32px 20px", color: "#131f2e", fontFamily: "Arial, sans-serif" }}>
      <style>{`
        .bp { background:#fff; max-width:800px; margin:28px auto 0; padding:44px 48px; font-size:15px; line-height:1.6; color:#131f2e; box-sizing:border-box; }
        .bp header { display:flex; align-items:center; gap:12px; border-bottom:2px solid #c8a84b; padding-bottom:12px; margin-bottom:22px; font-family:Georgia,serif; font-size:18px; letter-spacing:.12em; color:#0d2818; }
        .bp h1,.bp h2,.bp h3 { font-family:Georgia,serif; font-weight:400; color:#0d2818; line-height:1.25; break-after:avoid; }
        .bp h1 { font-size:32px; margin:0 0 4px; } .bp h2 { font-size:21px; margin:26px 0 8px; } .bp h3 { font-size:17px; margin:16px 0 4px; }
        .bp p { margin:0 0 9px; } .bp p,.bp td,.bp th,.bp dd { white-space:pre-line; overflow-wrap:anywhere; }
        .bp .quiet { font-size:13px; color:#2e4258; margin-top:8px; }
        .bp dl { display:grid; grid-template-columns:1fr 1fr; gap:0 24px; margin:14px 0 0; }
        .bp dl div { display:grid; grid-template-columns:110px 1fr; padding:7px 0; border-bottom:1px solid #cfc7b6; } .bp dt { font-weight:700; } .bp dd { margin:0; }
        .bp table { width:100%; border-collapse:collapse; table-layout:fixed; font-size:14px; }
        .bp thead th { background:#0d2818; color:#fff; } .bp th,.bp td { text-align:left; vertical-align:top; padding:8px 10px; border-bottom:1px solid #cfc7b6; }
        .bp tr,.bp section { break-inside:avoid; }
        @media (max-width:640px) { .bp { padding:24px 16px; } .bp dl { grid-template-columns:1fr; } }
        @media print {
          @page { size:A4; margin:16mm 17mm; }
          body * { visibility:hidden; } .bp,.bp * { visibility:visible; }
          .noprint { display:none !important; } main { padding:0 !important; background:#fff !important; min-height:0 !important; }
          .bp { max-width:none; margin:0; padding:0; font-size:11pt; } .bp table { font-size:10.5pt; } .bp .quiet { font-size:9.5pt; }
          .bp thead th { print-color-adjust:exact; -webkit-print-color-adjust:exact; }
        }
      `}</style>
      <div className="noprint" style={{ maxWidth: 800, margin: "0 auto" }}>
        <Link href="/admin" style={{ color: "#0d2818" }}>&larr; Admin</Link>
        <h1 style={{ fontFamily: "Georgia, serif", fontWeight: 400, fontSize: "2rem", margin: "16px 0 8px" }}>Make a Personal Health Blueprint</h1>
        <p style={{ lineHeight: 1.7, margin: "0 0 16px", maxWidth: 680 }}>
          Fill in the note template during the consultation and save it in the clinical record. Then paste the finished note here. Only Part B goes into the Blueprint. Nothing you paste is sent or saved.
        </p>
        <button type="button" onClick={copyTemplate} style={btn}>{copied ? "Copied" : "Copy blank note template"}</button>
        <label htmlFor="note" style={{ display: "block", fontWeight: 700, margin: "22px 0 7px" }}>Finished consultation note</label>
        <textarea id="note" value={note} onChange={(e) => { setNote(e.target.value); setChecked(false); }} rows={16} spellCheck autoComplete="off"
          style={{ width: "100%", boxSizing: "border-box", padding: 14, border: "1px solid #607080", fontFamily: "ui-monospace, Menlo, monospace", fontSize: ".88rem", lineHeight: 1.6 }} />
        {note.trim() !== "" && problems.length > 0 && (
          <div role="status" style={{ marginTop: 14, padding: "14px 18px", background: "#fff", border: "1px solid #7a1616" }}>
            <strong>{problems.length === 1 ? "One thing to fix" : `${problems.length} things to fix`} before this can be used</strong>
            <ul style={{ margin: "8px 0 0", paddingLeft: 20, lineHeight: 1.7 }}>{problems.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        )}
        {ready && (
          <div style={{ marginTop: 18, display: "grid", gap: 14, justifyItems: "start" }}>
            <label style={{ display: "flex", gap: 10, lineHeight: 1.6 }}>
              <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} style={{ width: 18, height: 18, marginTop: 3, flexShrink: 0 }} />
              I have read the Blueprint below, it is for the right patient, and I approve it.
            </label>
            <button type="button" onClick={print} disabled={!checked} style={{ ...btn, background: "#0d2818", color: "#fff", opacity: checked ? 1 : 0.5, cursor: checked ? "pointer" : "not-allowed" }}>Save as PDF or print</button>
          </div>
        )}
      </div>
      {ready && <Report b={blueprint} />}
    </main>
  );
}
