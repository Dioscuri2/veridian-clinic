"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { FONTS } from "@/components/globalStyles";
import { noteTemplate, parseNote, type Blueprint } from "@/lib/blueprintNote";

// Everything on this page happens in the browser. The note and the finished report are
// never sent to the server or saved here: file both in the patient's clinical record.

const btn: React.CSSProperties = { padding: "11px 18px", border: "1px solid #0d2818", background: "#fff", color: "#0d2818", fontSize: ".92rem", cursor: "pointer" };

const STATUS_MARK: Record<string, string> = { "Maintain and improve": "open", "Look into further": "half", "Needs attention": "full", "Act soon": "soon" };

const lines = (text = "") => text.split("\n").filter(Boolean);

/** The clinician's words exactly as written: one line is a paragraph, several are a list. */
function Prose({ text }: { text?: string }) {
  const all = lines(text);
  if (all.length < 2) return <p>{all[0]}</p>;
  return <ul>{all.map((x, i) => <li key={i}>{x}</li>)}</ul>;
}

/** A line written as "Blood pressure: one high reading" gets its label in the left column. */
function RiskLine({ text }: { text: string }) {
  const at = text.indexOf(":");
  if (at < 1 || at > 32 || !text.slice(at + 1).trim()) return <li><span className="wide">{text}</span></li>;
  return <li><strong>{text.slice(0, at)}</strong><span>{text.slice(at + 1).trim()}</span></li>;
}

function Report({ b }: { b: Blueprint }) {
  const areas = [
    ["Metabolic health", b.metabolicStatus, b.metabolicNote],
    ["Cardiovascular health", b.cardioStatus, b.cardioNote],
    ["Fitness and strength", b.fitnessStatus, b.fitnessNote],
    ["Sleep and recovery", b.sleepStatus, b.sleepNote],
  ];
  const recs = [1, 2, 3].filter((n) => b[`rec${n}`]).map((n) => [b[`rec${n}`], b[`rec${n}Why`], b[`rec${n}When`]]);
  const tests = [1, 2].filter((n) => b[`test${n}`]).map((n) => [b[`test${n}`], b[`test${n}Why`], b[`test${n}Where`]]);
  const plan = [["Days 1 to 30", b.month1], ["Days 31 to 60", b.month2], ["Days 61 to 90", b.month3]];
  return (
    <article className="bp">
      <header>
        <div className="brand">
          <svg viewBox="0 0 40 40" width="38" height="38" fill="none" aria-hidden="true"><circle cx="14" cy="20" r="12" stroke="#f6f1e8" strokeWidth="3.2" /><circle cx="26" cy="20" r="12" stroke="#c8a84b" strokeWidth="3.2" /></svg>
          <span>VERIDIAN<small>CLINIC</small></span>
          <em>Confidential clinical report</em>
        </div>
        <h1>Your Personal Health Blueprint</h1>
        <dl>
          {[["Name", b.patientName], ["Date of birth", b.dob], ["Review date", b.reviewDate], ["Your GP", b.clinician]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </header>
      <h2>Your health in brief</h2>
      <div className="brief">{lines(b.summary).map((x, i) => <p key={i}>{x}</p>)}</div>
      <h2>Your health priorities</h2>
      <div className="areas">
        {areas.map(([area, status, note]) => (
          <div key={area} className="area">
            <h3>{area}</h3>
            <p className="status"><i className={STATUS_MARK[status]} aria-hidden="true" />{status}</p>
            <p>{note}</p>
          </div>
        ))}
      </div>
      <h2>Your risk summary</h2>
      <ul className="risks">{lines(b.risks).map((x, i) => <RiskLine key={i} text={x} />)}</ul>
      <div className="two">
        <div><h3>Results we reviewed</h3><Prose text={b.results} /></div>
        <div><h3>What we could not assess</h3><Prose text={b.notAssessed} /></div>
      </div>
      <h2>Your recommendations</h2>
      <ol className="recs">
        {recs.map(([what, why, when], i) => (
          <li key={i}><span className="num" aria-hidden="true">{i + 1}</span><div><h3>{what}</h3><p>{why}</p></div><p className="when">{when}</p></li>
        ))}
      </ol>
      <h2>Tests worth considering</h2>
      {tests.length ? (
        <div className="tests">
          {tests.map(([test, why, where], i) => <div key={i}><h3>{test}</h3><p>{why}</p><p><strong>Where:</strong> {where}</p></div>)}
        </div>
      ) : <p>You do not need any further tests at this stage.</p>}
      <p className="quiet">Tests are optional and are not included in the review price. Veridian sells blood tests. You can also ask your NHS GP, use another provider, or decide not to test.</p>
      <h2>Your 90-day plan</h2>
      <div className="plan">{plan.map(([when, what]) => <div key={when}><h3>{when}</h3><Prose text={what} /></div>)}</div>
      <h2>Your follow-up</h2>
      {lines(b.followUp).map((x, i) => <p key={i}>{x}</p>)}
      <p><strong>Summary sent to your NHS GP:</strong> {b.gpShared}</p>
      <section className="help">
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

  async function print() {
    await document.fonts.ready;
    const before = document.title;
    document.title = `Personal Health Blueprint ${blueprint.patientName} ${blueprint.reviewDate.replace(/\//g, "-")}`;
    window.print();
    document.title = before;
  }

  return (
    <main style={{ minHeight: "100vh", background: "#ede5d4", padding: "32px 20px", color: "#131f2e", fontFamily: "Arial, sans-serif" }}>
      <style>{FONTS}</style>
      <style>{`
        .bp { --cg:"Cormorant Garamond",Georgia,serif; background:#fff; max-width:800px; margin:28px auto 0; padding:0 48px 44px; font:400 15px/1.6 Figtree,Arial,sans-serif; color:#2e4258; box-sizing:border-box; overflow-wrap:anywhere; }
        .bp * { box-sizing:border-box; }
        .bp header { margin:0 -48px; padding:40px 48px 32px; background:#0d2818; color:#f6f1e8; }
        .bp .brand { display:flex; align-items:center; gap:12px; font:600 21px/1 var(--cg); letter-spacing:.16em; }
        .bp .brand span { white-space:nowrap; }
        .bp .brand small { display:block; font:500 9px/1 Figtree,Arial,sans-serif; letter-spacing:.24em; margin-top:5px; }
        .bp .brand em { margin-left:auto; text-align:right; font:500 13px/1.4 Figtree,Arial,sans-serif; letter-spacing:0; }
        .bp h1,.bp h2 { font-family:var(--cg); font-weight:500; color:#0d2818; line-height:1.15; break-after:avoid; }
        .bp h1 { font-size:46px; color:#f6f1e8; margin:40px 0 26px; } .bp h2 { font-size:29px; margin:34px 0 12px; }
        .bp h3 { font-size:15.5px; font-weight:600; color:#131f2e; line-height:1.4; margin:0 0 4px; break-after:avoid; }
        .bp p { margin:0 0 8px; } .bp strong { font-weight:600; color:#131f2e; } .bp .quiet { font-size:13px; margin-top:12px; }
        .bp dl { display:grid; grid-template-columns:1.3fr 1fr 1fr 1.3fr; gap:12px 22px; margin:0; padding-top:14px; border-top:1px solid #c8a84b; }
        .bp dt { font-size:12.5px; color:#dcd6c8; } .bp dd { margin:0; font-weight:500; }
        .bp ul,.bp ol { margin:0; padding:0 0 0 17px; } .bp li { margin:0 0 7px; } .bp li::marker { color:#9a7d2b; }
        .bp .brief { font-size:16.5px; color:#131f2e; }
        .bp .areas,.bp .two,.bp .tests { display:grid; grid-template-columns:1fr 1fr; gap:22px 32px; }
        .bp .area { border-top:2px solid #c8a84b; padding-top:11px; }
        .bp .status { display:flex; align-items:center; gap:8px; font-weight:600; font-size:14px; color:#0d2818; margin:0 0 6px; }
        .bp .status i { width:13px; height:13px; border:2px solid #0d2818; border-radius:50%; flex:none; }
        .bp .status .half { background:linear-gradient(90deg,#0d2818 50%,transparent 50%); } .bp .status .full { background:#0d2818; } .bp .status .soon { background:#7a1616; border-color:#7a1616; border-radius:0; }
        .bp .risks { list-style:none; padding:0; border-top:1px solid #d9cfba; margin-bottom:26px; }
        .bp .risks li { display:grid; grid-template-columns:150px 1fr; gap:0 16px; margin:0; padding:10px 0; border-bottom:1px solid #d9cfba; }
        .bp .risks span { display:block; } .bp .risks strong + span::first-letter { text-transform:uppercase; } .bp .risks .wide { grid-column:1 / -1; }
        .bp .two h3,.bp .plan h3 { font:600 20px/1.25 var(--cg); font-variant-numeric:lining-nums; color:#0d2818; margin-bottom:7px; }
        .bp .recs { list-style:none; padding:0; border-top:1px solid #d9cfba; }
        .bp .recs li { display:grid; grid-template-columns:38px 1fr 132px; gap:0 14px; margin:0; padding:16px 0 10px; border-bottom:1px solid #d9cfba; }
        .bp .num { font:500 34px/1 var(--cg); font-variant-numeric:lining-nums; color:#9a7d2b; } .bp .when { font-weight:600; color:#0d2818; }
        .bp .tests > div { background:#f6f1e8; padding:18px 20px 12px; }
        .bp .plan { display:grid; grid-template-columns:repeat(3,1fr); gap:24px; } .bp .plan > div { border-top:4px solid #0d2818; padding-top:12px; }
        .bp .help { background:#0d2818; color:#f6f1e8; padding:24px 28px 18px; margin-top:28px; } .bp .help h2 { color:#f6f1e8; margin-top:0; } .bp .help strong { color:#fff; }
        .bp .area,.bp .risks,.bp li,.bp .tests > div,.bp .plan > div,.bp section { break-inside:avoid; }
        @media (max-width:640px) {
          .bp { padding:0 20px 28px; } .bp header { margin:0 -20px; padding:28px 20px 24px; } .bp h1 { font-size:36px; margin:30px 0 22px; }
          .bp dl { grid-template-columns:1fr 1fr; } .bp .areas,.bp .two,.bp .tests,.bp .plan,.bp .risks li { grid-template-columns:1fr; }
          .bp .recs li { grid-template-columns:30px 1fr; } .bp .when { grid-column:2; }
        }
        @media print {
          @page { size:A4; margin:15mm 0; } @page:first { margin-top:0; }
          body * { visibility:hidden; } .bp,.bp * { visibility:visible; }
          .noprint { display:none !important; } main { padding:0 !important; background:#fff !important; min-height:0 !important; }
          .bp { max-width:none; margin:0; padding:0 18mm; font-size:10.5pt; print-color-adjust:exact; -webkit-print-color-adjust:exact; } .bp header { margin:0 -18mm; padding:14mm 18mm 10mm; }
          .bp .brief { font-size:11.5pt; } .bp .quiet { font-size:9.5pt; }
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
