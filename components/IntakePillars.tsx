"use client";
import { INTAKE_PILLARS, type IntakeQuestion, type ReviewAnswers } from "@/lib/intakeQuestions";

const label: React.CSSProperties = { display: "block", fontSize: ".9rem", fontWeight: 600, color: "rgba(246,241,232,.9)", lineHeight: 1.5, marginBottom: 7 };
const hint: React.CSSProperties = { fontSize: ".8rem", color: "rgba(246,241,232,.7)", lineHeight: 1.6, margin: "6px 0 0" };
export const darkField: React.CSSProperties = { width: "100%", padding: "12px 14px", background: "rgba(246,241,232,.06)", border: "1px solid rgba(246,241,232,.3)", fontSize: "1rem", color: "var(--iv)", boxSizing: "border-box", lineHeight: 1.6 };

/** Shown as soon as the answer is Yes, before the patient goes any further. */
function ExertionWarning() {
  return (
    <p role="alert" style={{ margin: "10px 0 0", padding: "14px 16px", background: "rgba(122,22,22,.35)", border: "1px solid #ff9b9b", fontSize: ".9rem", color: "var(--iv)", lineHeight: 1.7 }}>
      <strong>Please do not wait for this review.</strong> If you have chest pain or breathlessness now, call 999. If it comes and goes with activity, contact your GP surgery or NHS 111 today. You can still finish this form.
    </p>
  );
}

export default function IntakePillars({ answers, onChange }: { answers: ReviewAnswers; onChange: (id: string, value: string) => void }) {
  const field = (q: IntakeQuestion) => {
    const value = answers[q.id] || "";
    const id = `rq-${q.id}`;
    if (q.kind === "checks") {
      const picked = value ? value.split("; ") : [];
      const toggle = (o: string) => {
        const none = o === "None of these";
        const next = picked.includes(o) ? picked.filter((x) => x !== o) : none ? [o] : [...picked.filter((x) => x !== "None of these"), o];
        onChange(q.id, next.join("; "));
      };
      return (
        <fieldset key={q.id} style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>
          <legend style={{ ...label, padding: 0 }}>{q.label}</legend>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%,240px),1fr))", gap: "2px 20px" }}>
            {q.options!.map((o) => (
              <label key={o} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "8px 0", fontSize: ".9rem", color: "rgba(246,241,232,.85)", lineHeight: 1.5, cursor: "pointer" }}>
                <input type="checkbox" checked={picked.includes(o)} onChange={() => toggle(o)} style={{ width: 18, height: 18, marginTop: 1, flexShrink: 0, accentColor: "#c8a84b" }} />
                {o}
              </label>
            ))}
          </div>
        </fieldset>
      );
    }
    const common = { id, value, "aria-describedby": q.hint ? `${id}-hint` : undefined };
    return (
      <div key={q.id} style={{ gridColumn: q.kind === "area" ? "1 / -1" : undefined }}>
        <label htmlFor={id} style={label}>{q.label}</label>
        {q.kind === "select" ? (
          <select {...common} onChange={(e) => onChange(q.id, e.target.value)} style={darkField}>
            <option value="" style={{ color: "#131f2e" }}>Select...</option>
            {q.options!.map((o) => <option key={o} value={o} style={{ color: "#131f2e" }}>{o}</option>)}
          </select>
        ) : q.kind === "area" ? (
          <textarea {...common} rows={2} maxLength={1000} placeholder={q.placeholder} onChange={(e) => onChange(q.id, e.target.value)} style={{ ...darkField, resize: "vertical" }} />
        ) : (
          <input {...common} type="text" maxLength={200} placeholder={q.placeholder} onChange={(e) => onChange(q.id, e.target.value)} style={darkField} />
        )}
        {q.hint && <p id={`${id}-hint`} style={hint}>{q.hint}</p>}
        {q.id === "exertionSymptoms" && value === "Yes" && <ExertionWarning />}
        {q.id === "mood" && (value === "More than half the days" || value === "Nearly every day") && (
          <p style={{ ...hint, fontSize: ".9rem", color: "var(--iv)" }}>
            Thank you for telling us. If you need to talk to someone now, call NHS 111 and choose the mental health option, or Samaritans free on 116 123. If you are in immediate danger, call 999.
          </p>
        )}
      </div>
    );
  };

  return (
    <div style={{ display: "grid", gap: 36, padding: "8px 0" }}>
      <p style={{ margin: 0, fontSize: ".95rem", color: "rgba(246,241,232,.85)", lineHeight: 1.7 }}>
        The next questions cover the four areas of your review. Answer what you can and leave blank anything you do not know.
      </p>
      {INTAKE_PILLARS.map((p) => (
        <section key={p.title} aria-label={p.title} style={{ borderTop: "2px solid var(--go)", paddingTop: 18, display: "grid", gap: 22 }}>
          <h3 className="cg" style={{ fontSize: "1.45rem", fontWeight: 500, color: "var(--iv)", margin: 0 }}>{p.title}</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%,280px),1fr))", gap: 22, alignItems: "start" }}>
            {p.questions.filter((q) => q.kind !== "checks").map(field)}
          </div>
          {p.questions.filter((q) => q.kind === "checks").map(field)}
        </section>
      ))}
    </div>
  );
}
