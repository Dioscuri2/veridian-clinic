import Image from "next/image";
import Link from "next/link";

/**
 * The GP health review, described once. The homepage and the partner pages share
 * these sections so they always say the same thing and differ only in price.
 */
const pillars = [
  { title: "Heart health", body: "Your family history, cholesterol results, smoking history and blood pressure readings if you have them, and what they suggest about your cardiovascular risk." },
  { title: "Metabolic health", body: "Weight and waist changes, blood sugar history, diet and activity, and whether there are early signs worth checking." },
  { title: "Energy and recovery", body: "Sleep, tiredness, stress and how well you recover, including sleep tracker data if you already collect it." },
  { title: "Fitness and function", body: "Strength, stamina, balance and mobility, and what you want to keep doing in the years ahead" },
];

const steps = [
  { time: "Before", title: "Your health history", body: "After booking, you complete our health history form, which takes about 10 minutes, and share any recent test results. The GP reads them before you meet." },
  { time: "30 min", title: "Your video consultation", body: "You talk through your history, your lifestyle, the four areas above and anything that is on your mind. There is time for your questions." },
  { time: "24 hours", title: "Your written recommendations", body: "You receive a personal summary: what was discussed, what matters most for you, practical steps to take and any follow-up that is clinically indicated." },
];

const included = [
  "30-minute video consultation with a GP",
  "Review of your medical and lifestyle history",
  "Discussion of your cardiovascular and metabolic risk",
  "Review of your sleep, recovery, fitness and day-to-day function",
  "Review of relevant results you already have",
  "Personal written recommendations within 24 hours",
];

const notIncluded = [
  "New blood tests or other investigations",
  "A physical examination",
  "Urgent or emergency care",
  "Ongoing care or repeat prescriptions, which stay with your usual GP",
];


export type Faq = { q: string; a: string };

/** Questions every visitor sees. `travel` says how far the blood draw is likely to be. */
export const reviewFaqs = (travel: string): Faq[] => [
  { q: "Is this the same as a GP appointment?", a: "No. It is a planned review of your longer-term health, not an appointment for a new or urgent problem. It complements, rather than replaces, your NHS or regular GP care, and any changes to your established treatment stay with your GP and specialists. We are happy to share a summary with them if you wish." },
  { q: "Will I be asked to buy tests?", a: "You may not need any. If a test could change what you do next, the GP will explain why, what it costs and what else you could do, including asking your NHS GP or doing nothing for now. Veridian sells blood tests, so we want you to know that and to feel free to say no or go elsewhere." },
  { q: "If I choose a blood test, how is it done?", a: `Our comprehensive panels need a sample from a vein, taken by a trained professional at a Randox clinic. They cannot be done with a finger-prick kit at home. ${travel} The test and the clinic's blood draw fee are both separate from this consultation, and you would see the full cost before deciding.` },
  { q: "What if I need to cancel?", a: "Bookings are handled by ThanksDoc and their terms apply. You can change your appointment with more than 48 hours' notice. With less than 48 hours' notice you are not entitled to a refund or exchange. If we have to cancel, you are refunded in full. Your statutory cancellation rights also apply and are set out in our terms of service." },
];

/** `fitnessEnding` lets a sports club page finish the fitness line in its own words. */
export function ReviewPillars({ fitnessEnding = "" }: { fitnessEnding?: string }) {
  return (
    <section className="sec bg-wh">
      <div className="wrap" style={{ maxWidth: 980 }}>
        <div className="sh text-center">
          <h2 className="sh-title">What we look at together</h2>
        </div>
        <div className="g2">
          {pillars.map((p) => (
            <div key={p.title} style={{ borderTop: "2px solid var(--go)", paddingTop: 18 }}>
              <h3 className="cg" style={{ fontSize: "1.4rem", fontWeight: 500, color: "var(--sl)", marginBottom: 8 }}>{p.title}</h3>
              <p style={{ fontSize: ".92rem", color: "var(--sl2)", lineHeight: 1.85 }}>{p.title === "Fitness and function" ? `${p.body}${fitnessEnding}.` : p.body}</p>
            </div>
          ))}
        </div>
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
          Already booked? <Link href="/intake" style={{ color: "var(--fo)", textDecoration: "underline" }}>Complete your health history form</Link>
        </p>
      </div>
    </section>
  );
}

export function ReviewInclusions({ rate }: { rate: string }) {
  return (
    <section className="sec bg-wh">
      <div className="wrap" style={{ maxWidth: 980 }}>
        <div className="g2">
          <div className="card-iv">
            <h2 className="cg" style={{ fontSize: "1.5rem", fontWeight: 500, color: "var(--sl)", marginBottom: 14 }}>Included in your {rate}</h2>
            <ul className="chk">{included.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="card-iv">
            <h2 className="cg" style={{ fontSize: "1.5rem", fontWeight: 500, color: "var(--sl)", marginBottom: 14 }}>Not included</h2>
            <ul style={{ paddingLeft: 18 }}>
              {notIncluded.map((x) => <li key={x} style={{ padding: "5px 0", fontSize: ".88rem", color: "var(--sl2)", lineHeight: 1.7 }}>{x}</li>)}
            </ul>
          </div>
        </div>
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
              A UK-qualified GP with a special interest in preventive medicine, metabolic health and longevity. Your review is with a GP throughout, and your written recommendations come from the GP you spoke to.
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
