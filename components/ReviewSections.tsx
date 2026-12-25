import Image from "next/image";
import Link from "next/link";
import { DRAW_FEE } from "@/data/panels";

/**
 * The Personal Health Review, described once. The homepage, /discovery-call and the
 * partner pages share these sections so they always say the same thing and differ
 * only in price. Three questions, kept apart: what we assess, what you receive,
 * what you can do with it.
 */
export const REVIEW_NAME = "Personal Health Review";
export const REVIEW_HEADLINE = "Understand your health. Know what to focus on. Have a plan.";
export const REVIEW_INTRO =
  "A 30-minute video consultation with a practising GP, looking at your current health, lifestyle, risk factors and priorities for healthy ageing. Within 24 hours you receive a written plan that is yours to use, whether or not you do anything further with us.";

const pillars = [
  { title: "Metabolic health", items: ["Weight and waist measurements", "Blood sugar and diabetes risk factors", "Metabolic blood results you already have", "Nutrition and eating habits", "Energy and tiredness"] },
  { title: "Cardiovascular health", items: ["Blood pressure history", "Cholesterol results you already have", "Family history and smoking", "Your heart and circulation risk factors", "QRISK3 score, where appropriate and if you have the readings it needs"] },
  { title: "Fitness and strength", items: ["How active you are", "Stamina and cardiovascular fitness", "Muscle strength and day-to-day function", "Mobility concerns", "Data from your watch or tracker, if you use one"] },
  { title: "Sleep and recovery", items: ["Sleep quality and duration", "Daytime energy", "Stress and recovery", "Risk factors for sleep disorders", "Emotional wellbeing"] },
];

const blueprint = [
  { title: "Your health priorities", body: "Where you stand in each of the four areas, and which to work on first." },
  { title: "Your risk summary", body: "The risk factors that apply to you, explained in plain English." },
  { title: "Your recommendations", body: "Practical steps in order of importance, with the reason for each." },
  { title: "Tests worth considering", body: "Which further tests may help and why, or a clear note that you do not need any." },
  { title: "Your 90-day plan", body: "What to do in the first, second and third month." },
  { title: "Your follow-up", body: "When to review your progress, and with whom." },
];

const sample = [
  { area: "Metabolic health", status: "Needs attention" },
  { area: "Cardiovascular health", status: "Look into further" },
  { area: "Fitness and strength", status: "Maintain and improve" },
  { area: "Sleep and recovery", status: "Needs attention" },
];

const uses = [
  { time: "Days 1 to 30", title: "Set your priorities", body: "Start with the one or two changes that matter most, and arrange any checks you have agreed." },
  { time: "Days 31 to 60", title: "Put the plan into practice", body: "Build the activity, food and sleep changes into your week, at a level that suits you." },
  { time: "Days 61 to 90", title: "Review your progress", body: "Look at what has changed and decide what to keep, adjust or check again." },
];

const steps = [
  { time: "Before", title: "Your health questionnaire", body: "After booking, you complete our online form, which takes about 10 minutes, covering all four areas, and attach any recent test results. The GP reads them before you meet." },
  { time: "30 min", title: "Your video consultation", body: "We start with your history and what matters to you, work through the four areas, then agree your priorities. There is time for your questions." },
  { time: "24 hours", title: "Your Personal Health Blueprint", body: "The GP writes and approves your plan, and you receive it within 24 hours of the consultation." },
];

/** The nine things every patient receives, in the order they happen. */
const included = [
  "Health questionnaire before your consultation",
  "30-minute virtual consultation with a GP",
  "Review of four areas of your health",
  "Review of relevant blood results you already have",
  "Personalised summary of your risk factors",
  "Written Personal Health Blueprint",
  "Recommendations in order of priority",
  "90-day action roadmap",
  "Advice on further investigations and follow-up",
];

const notIncluded = [
  "New blood tests or other investigations",
  "A physical examination",
  "Formal fitness testing, such as a VO2 max test",
  "Urgent or emergency care",
  "Ongoing care or repeat prescriptions, which stay with your usual GP",
];

export type Faq = { q: string; a: string };

/** Questions every visitor sees. `travel` says how far the blood draw is likely to be. */
export const reviewFaqs = (travel: string): Faq[] => [
  { q: "Is this the same as a GP appointment?", a: "No. It is a planned review of your longer-term health, not an appointment for a new or urgent problem. It complements, rather than replaces, your NHS or regular GP care, and any changes to your established treatment stay with your GP and specialists. We are happy to share a summary with them if you wish." },
  { q: "Will I be asked to buy tests?", a: "You may not need any. If a test could change what you do next, the GP will explain why, what it costs and what else you could do, including asking your NHS GP or doing nothing for now. Veridian sells blood tests, so we want you to know that and to feel free to say no or go elsewhere." },
  { q: "If I choose a blood test, how is it done?", a: `Our comprehensive panels need a sample from a vein, taken by a trained professional at a Randox clinic. They cannot be done with a finger-prick kit at home. ${travel} The test and the clinic's blood draw fee are both separate from this consultation. The panel prices on our website are totals that include that fee.` },
  { q: "What if I need to cancel?", a: "Bookings are handled by ThanksDoc and their terms apply. You can change your appointment with more than 48 hours' notice. With less than 48 hours' notice you are not entitled to a refund or exchange. If we have to cancel, you are refunded in full. Your statutory cancellation rights also apply and are set out in our terms of service." },
];

export function ReviewPillars() {
  return (
    <section className="sec bg-wh">
      <div className="wrap" style={{ maxWidth: 980 }}>
        <div className="sh text-center">
          <h2 className="sh-title">What we assess</h2>
          <p className="sh-body" style={{ fontSize: "1rem", maxWidth: 620 }}>Four areas of your health, reviewed together in one conversation.</p>
        </div>
        <div className="g2">
          {pillars.map((p) => (
            <div key={p.title} style={{ borderTop: "2px solid var(--go)", paddingTop: 18 }}>
              <h3 className="cg" style={{ fontSize: "1.4rem", fontWeight: 500, color: "var(--sl)", marginBottom: 8 }}>{p.title}</h3>
              <ul className="chk">{p.items.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
        <p style={{ fontSize: ".88rem", color: "var(--sl2)", lineHeight: 1.8, marginTop: 32 }}>
          These are the areas we talk through. The review does not include new measurements or diagnostic tests, and we work from the information you have.
        </p>
      </div>
    </section>
  );
}

export function ReviewBlueprint() {
  return (
    <section className="sec bg-iv2">
      <div className="wrap" style={{ maxWidth: 1040 }}>
        <div className="sh text-center">
          <h2 className="sh-title">What you receive</h2>
          <p className="sh-body" style={{ fontSize: "1rem", maxWidth: 640 }}>Your Personal Health Blueprint: a written report, prepared for you and approved by the GP you spoke to.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%,380px),1fr))", gap: 48, alignItems: "start" }}>
          <figure style={{ margin: 0 }}>
            <div style={{ background: "var(--wh)", boxShadow: "0 18px 50px rgba(13,40,24,.14)", padding: "clamp(22px,4vw,36px)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 16, borderBottom: "2px solid var(--go)", paddingBottom: 14, marginBottom: 20 }}>
                <span className="cg" style={{ fontSize: "1.05rem", fontWeight: 600, letterSpacing: ".08em", color: "var(--fo)" }}>VERIDIAN CLINIC</span>
                <span style={{ fontSize: ".78rem", fontWeight: 600, color: "var(--sl2)" }}>Example</span>
              </div>
              <p className="cg" style={{ fontSize: "1.7rem", fontWeight: 500, color: "var(--sl)", lineHeight: 1.2, marginBottom: 18 }}>Your Personal Health Blueprint</p>
              <p style={{ fontSize: ".86rem", fontWeight: 600, color: "var(--fo)", marginBottom: 6 }}>Your health priorities</p>
              {sample.map((x) => (
                <div key={x.area} style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "2px 16px", padding: "9px 0", borderBottom: "1px solid rgba(0,0,0,.08)", fontSize: ".88rem" }}>
                  <span style={{ color: "var(--sl)" }}>{x.area}</span>
                  <span style={{ color: "var(--fo)", fontWeight: 600 }}>{x.status}</span>
                </div>
              ))}
              <p style={{ fontSize: ".86rem", fontWeight: 600, color: "var(--fo)", margin: "20px 0 6px" }}>Your recommendations</p>
              <ol style={{ paddingLeft: 18, fontSize: ".88rem", color: "var(--sl2)", lineHeight: 1.8 }}>
                <li>Record your blood pressure at home for a week.</li>
                <li>Ask for an up-to-date cholesterol test.</li>
                <li>Add two short strength sessions a week.</li>
              </ol>
            </div>
            <figcaption style={{ fontSize: ".82rem", color: "var(--sl2)", lineHeight: 1.7, marginTop: 14 }}>
              Illustrative example, not a real patient. Your recommendations depend on your own health and the information available.
            </figcaption>
          </figure>
          <dl style={{ margin: 0 }}>
            {blueprint.map((x, i) => (
              <div key={x.title} style={{ padding: i ? "16px 0" : "0 0 16px", borderBottom: i < blueprint.length - 1 ? "1px solid rgba(0,0,0,.1)" : "none" }}>
                <dt className="cg" style={{ fontSize: "1.25rem", fontWeight: 500, color: "var(--sl)", marginBottom: 2 }}>{x.title}</dt>
                <dd style={{ margin: 0, fontSize: ".92rem", color: "var(--sl2)", lineHeight: 1.75 }}>{x.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function ReviewUses() {
  return (
    <section className="sec bg-fo">
      <div className="wrap" style={{ maxWidth: 1040 }}>
        <div className="sh text-center">
          <h2 className="sh-title" style={{ color: "var(--iv)" }}>What you can do with it</h2>
          <p className="sh-body" style={{ fontSize: "1rem", maxWidth: 620, color: "rgba(246,241,232,.8)" }}>Your Blueprint turns the conversation into a plan for the next three months.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%,260px),1fr))", gap: 32 }}>
          {uses.map((u) => (
            <div key={u.time} style={{ borderTop: "2px solid var(--go)", paddingTop: 18 }}>
              <p style={{ fontSize: ".86rem", fontWeight: 600, color: "var(--go2)", marginBottom: 6 }}>{u.time}</p>
              <h3 className="cg" style={{ fontSize: "1.4rem", fontWeight: 500, color: "var(--iv)", marginBottom: 8 }}>{u.title}</h3>
              <p style={{ fontSize: ".92rem", color: "rgba(246,241,232,.8)", lineHeight: 1.8 }}>{u.body}</p>
            </div>
          ))}
        </div>
        <p style={{ fontSize: ".95rem", color: "rgba(246,241,232,.85)", lineHeight: 1.85, maxWidth: 720, margin: "36px auto 0", textAlign: "center" }}>
          The report is yours. You can share it with your NHS GP, use it to decide which tests are worth having and where, or simply follow the plan yourself.
        </p>
      </div>
    </section>
  );
}

export function ReviewSteps() {
  return (
    <section className="sec bg-iv">
      <div className="wrap" style={{ maxWidth: 860 }}>
        <div className="sh text-center">
          <h2 className="sh-title">How it works</h2>
        </div>
        {steps.map((s, i) => (
          <div key={s.title} style={{ display: "grid", gridTemplateColumns: "84px 1fr", gap: 20, padding: "24px 0", borderBottom: i < steps.length - 1 ? "1px solid rgba(0,0,0,.08)" : "none" }}>
            <p style={{ fontSize: ".84rem", fontWeight: 600, color: "var(--fo)", paddingTop: 4 }}>{s.time}</p>
            <div>
              <h3 className="cg" style={{ fontSize: "1.25rem", fontWeight: 500, color: "var(--sl)", marginBottom: 6 }}>{s.title}</h3>
              <p style={{ fontSize: ".92rem", color: "var(--sl2)", lineHeight: 1.85 }}>{s.body}</p>
            </div>
          </div>
        ))}
        <p style={{ fontSize: ".92rem", color: "var(--sl2)", lineHeight: 1.85, marginTop: 20 }}>
          Already booked? <Link href="/intake?for=review" style={{ color: "var(--fo)", textDecoration: "underline" }}>Complete your health history form</Link>
        </p>
      </div>
    </section>
  );
}

export function ReviewInclusions({ rate }: { rate: string }) {
  return (
    <section id="included" className="sec bg-wh" style={{ scrollMarginTop: "var(--nav-h)" }}>
      <div className="wrap" style={{ maxWidth: 980 }}>
        <div className="g2">
          <div className="card-iv">
            <h2 className="cg" style={{ fontSize: "1.5rem", fontWeight: 500, color: "var(--sl)", marginBottom: 14 }}>What your {rate} includes</h2>
            <ul className="chk">{included.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="card-iv">
            <h2 className="cg" style={{ fontSize: "1.5rem", fontWeight: 500, color: "var(--sl)", marginBottom: 14 }}>What it does not include</h2>
            <ul style={{ paddingLeft: 18 }}>
              {notIncluded.map((x) => <li key={x} style={{ padding: "5px 0", fontSize: ".88rem", color: "var(--sl2)", lineHeight: 1.7 }}>{x}</li>)}
            </ul>
          </div>
        </div>
        <p style={{ fontSize: ".95rem", color: "var(--sl2)", lineHeight: 1.8, marginTop: 28, textAlign: "center" }}>
          One payment. No subscription, and no obligation to buy anything else.
        </p>
      </div>
    </section>
  );
}

const pathway = [
  { title: "Personal Health Review", body: "A health questionnaire, 30 minutes with a GP on video, and your written Blueprint within 24 hours. For many people this is all they need." },
  { title: "Tests, only if they would help", body: "If a test could change what you do next, the GP explains why, the total cost and the alternatives, including your NHS GP. You decide." },
  { title: "Your blood sample", body: `We arrange an appointment at a Randox clinic, where a trained professional takes blood from a vein. You pay the ${DRAW_FEE} blood draw fee there, and you may need to travel. We do not use home kits.` },
  { title: "Results and next steps", body: "A GP writes up what your results mean and goes through them with you in a 15-minute consultation. Anything that needs NHS or specialist care is explained." },
];

/** The whole route from first conversation to results, including where blood is taken. */
export function AssessmentPathway() {
  return (
    <section className="sec bg-iv">
      <div className="wrap" style={{ maxWidth: 1040 }}>
        <div className="sh text-center">
          <h2 className="sh-title">How your assessment works</h2>
        </div>
        <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%,200px),1fr))", gap: "32px 28px" }}>
          {pathway.map((s, i) => (
            <li key={s.title} style={{ borderTop: "2px solid var(--go)", paddingTop: 16 }}>
              <p className="cg" style={{ fontSize: "1.6rem", fontWeight: 500, color: "var(--fo)", lineHeight: 1, marginBottom: 10 }}>{i + 1}</p>
              <h3 className="cg" style={{ fontSize: "1.25rem", fontWeight: 500, color: "var(--sl)", lineHeight: 1.25, marginBottom: 8 }}>{s.title}</h3>
              <p style={{ fontSize: ".9rem", color: "var(--sl2)", lineHeight: 1.8 }}>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ReviewDoctor() {
  return (
    <section className="sec bg-iv">
      <div className="wrap" style={{ maxWidth: 860 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%,260px),1fr))", gap: 36, alignItems: "center" }}>
          <Image src="/dr-oluwatosin-taiwo.jpg" alt="Dr Tosin Taiwo, GP and founder of Veridian Clinic" width={360} height={440} style={{ width: "100%", maxWidth: 320, height: "auto", objectFit: "cover" }} />
          <div>
            <h2 className="cg" style={{ fontSize: "1.9rem", fontWeight: 500, color: "var(--sl)", marginBottom: 6 }}>Dr Tosin Taiwo</h2>
            <p style={{ fontSize: ".86rem", fontWeight: 600, color: "var(--fo)", marginBottom: 14 }}>MBBS MRCGP MRCS. GP and founder, Veridian Clinic</p>
            <p style={{ fontSize: ".94rem", color: "var(--sl2)", lineHeight: 1.9 }}>
              A UK-qualified GP with a special interest in preventive medicine, metabolic health and longevity. Your review is with a GP throughout, and your Blueprint is approved by the GP you spoke to.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ReviewQuestions({ faqs }: { faqs: Faq[] }) {
  return (
    <section className="sec bg-wh">
      <div className="wrap" style={{ maxWidth: 760 }}>
        <div className="sh text-center">
          <h2 className="sh-title">Before you book</h2>
        </div>
        {faqs.map((f, i) => (
          <div key={f.q} style={{ padding: "22px 0", borderBottom: i < faqs.length - 1 ? "1px solid rgba(0,0,0,.08)" : "none" }}>
            <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--sl)", marginBottom: 8 }}>{f.q}</h3>
            <p style={{ fontSize: ".92rem", color: "var(--sl2)", lineHeight: 1.85 }}>{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function SafetyNotice() {
  return (
    <section className="bg-iv" style={{ padding: "32px var(--pad)" }}>
      <p className="wrap" style={{ maxWidth: 860, fontSize: ".86rem", color: "var(--sl2)", lineHeight: 1.8 }}>
        <strong style={{ color: "var(--fo)" }}>This service is not for emergencies.</strong> Call 999 if you have chest pain, breathlessness at rest, sudden face or arm weakness, or slurred speech. If you need help today and it is not an emergency, contact your GP surgery or NHS 111.
      </p>
    </section>
  );
}
