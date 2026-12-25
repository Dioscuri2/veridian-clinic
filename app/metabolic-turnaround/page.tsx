import type { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FONTS, CSS } from "@/components/globalStyles";

export const metadata: Metadata = {
  title: { absolute: "The Metabolic Turnaround | 90-Day GP-Led Programme | Veridian Clinic" },
  description: "A 90-day GP-led programme: blood tests, a GP results session, a written plan and fortnightly check-ins. £1,895 in full, or three payments of £695 (£2,085 in total).",
  alternates: { canonical: "https://veridianclinic.com/metabolic-turnaround" },
  openGraph: { images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Veridian Clinic" }],
    title: "The Metabolic Turnaround | Veridian Clinic",
    description: "Comprehensive blood panel, GP interpretation, personalised plan, and 90 days of fortnightly check-ins. Services run through ThanksDoc's CQC-registered framework.",
    url: "https://veridianclinic.com/metabolic-turnaround",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is the Metabolic Turnaround available outside London?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. GP sessions are delivered by video anywhere in the UK. Blood is taken at a Randox clinic. Randox does not have a clinic in every county, so you may need to travel.",
      },
    },
    {
      "@type": "Question",
      name: "What happens if results flag something serious?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Your GP will discuss findings with you directly and arrange appropriate referral or follow-up as clinically indicated. This is part of ongoing GP oversight throughout the programme.",
      },
    },
    {
      "@type": "Question",
      name: "How is this different from a health MOT?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A health MOT is typically a one-off assessment with no follow-through. The Metabolic Turnaround includes interpretation, a personalised plan, and 90 days of ongoing GP-led implementation support. The value is in the follow-through.",
      },
    },
    {
      "@type": "Question",
      name: "Is this regulated?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Services run through ThanksDoc's CQC-registered framework, and Dr Taiwo is a licensed GP registered with the GMC.",
      },
    },
    {
      "@type": "Question",
      name: "What is the investment?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The Metabolic Turnaround is £1,895 in full, or 3 monthly payments of £695, which is £2,085 in total. Laboratory testing costs are included. We confirm in writing, before you pay, whether the clinic blood draw fee is additional.",
      },
    },
  ],
};

const BOOKING_URL = "/discovery-call";

const callout: React.CSSProperties = {
  padding: "20px 24px",
  background: "rgba(200,168,75,.07)",
  borderLeft: "3px solid var(--go)",
  marginBottom: 24,
};

export default function MetabolicTurnaroundPage() {
  return (
    <>
      <style>{FONTS + CSS}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navigation />
      <main style={{ paddingTop: "var(--nav-h)" }}>

        {/* HERO */}
        <section className="sec bg-iv">
          <div className="wrap" style={{ maxWidth: 860 }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 18, flexWrap: "wrap" }}>
              <span style={{ fontSize: ".62rem", fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--go)", padding: "3px 10px", border: "1px solid rgba(200,168,75,.3)", background: "rgba(200,168,75,.06)" }}>
                Private GP Programme
              </span>
            </div>
            <h1
              className="cg a1"
              style={{ fontSize: "clamp(2.4rem,5.5vw,4rem)", fontWeight: 500, color: "var(--sl)", lineHeight: 1.1, marginBottom: 22 }}
            >
              Ninety days of structured, GP-led support for your metabolic health.
            </h1>
            <p
              className="a2"
              style={{ fontSize: "clamp(1rem,2.2vw,1.15rem)", color: "var(--sl2)", lineHeight: 1.9, maxWidth: 660, marginBottom: 32 }}
            >
              Blood tests, a results session, a written plan you can follow, and a GP check-in every fortnight.
            </p>
            <div className="a3" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href={BOOKING_URL} className="btn btn-fo">
                Start with a Personal Health Review, £127
              </Link>
              <a href="#what-is-included" className="btn btn-ol">See What is Included</a>
            </div>
            <div className="a3" style={{ display: "flex", gap: 24, marginTop: 28, flexWrap: "wrap" }}>
              {["CQC-registered framework", "GP-authored, evidence-based", "Private and confidential"].map(t => (
                <div key={t} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--go)", flexShrink: 0 }} />
                  <span style={{ fontSize: ".75rem", color: "var(--sl3)", fontFamily: "var(--ff-sans)", letterSpacing: ".04em" }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* THE PROBLEM */}
        <section className="sec bg-wh">
          <div className="wrap" style={{ maxWidth: 720 }}>
            <p className="lbl">What the tests add</p>
            <div className="rule" />
            <h2 className="cg" style={{ fontSize: "clamp(1.7rem,3.5vw,2.6rem)", fontWeight: 500, color: "var(--sl)", lineHeight: 1.2, marginBottom: 20 }}>
              More detail than a routine health check.
            </h2>
            <p style={{ fontSize: "1rem", color: "var(--sl2)", lineHeight: 1.95, marginBottom: 18 }}>
              The NHS Health Check measures fasting glucose, total cholesterol, and blood pressure. It is a good screening check and worth having. This programme is for people who want to look at their metabolic health in more depth, with time to act on what is found.
            </p>
            <p style={{ fontSize: "1rem", color: "var(--sl2)", lineHeight: 1.95, marginBottom: 18 }}>
              The programme uses our Metabolic Baseline blood panel. It adds fasting insulin, ApoB, lipoprotein(a), homocysteine, full thyroid function, vitamin D, inflammation, liver and kidney markers to the usual checks.
            </p>
            <div style={callout}>
              <p style={{ fontSize: ".92rem", color: "var(--sl2)", lineHeight: 1.85, margin: 0 }}>
                <strong style={{ color: "var(--fo)" }}>What it cannot do:</strong> no blood panel finds or rules out every condition, and results need to be read alongside your history. That is what the GP sessions are for.
              </p>
            </div>
          </div>
        </section>

        {/* WHAT IS INCLUDED */}
        <section id="what-is-included" className="sec bg-iv">
          <div className="wrap" style={{ maxWidth: 860 }}>
            <p className="lbl">The programme</p>
            <div className="rule" />
            <h2 className="cg" style={{ fontSize: "clamp(1.7rem,3.5vw,2.6rem)", fontWeight: 500, color: "var(--sl)", lineHeight: 1.2, marginBottom: 40 }}>
              Everything in one programme.
            </h2>
            <div style={{ display: "grid", gap: 2 }}>
              {[
                {
                  num: "01",
                  title: "Comprehensive Blood Panel",
                  body: "The Metabolic Baseline panel, covering metabolic function, cardiovascular risk, thyroid, inflammation, liver and kidney. Blood is taken from a vein by a trained professional at a Randox clinic, and you may need to travel. Results are usually back within 3 to 5 working days.",
                },
                {
                  num: "02",
                  title: "GP Result Interpretation Session (60 min)",
                  body: "A full-length GP consultation focused entirely on your results. An explanation of every relevant finding in plain language, what the pattern means for your specific physiology, and the clear action steps that follow.",
                },
                {
                  num: "03",
                  title: "Your Personalised Metabolic Plan",
                  body: "A written plan built from your results: dietary adjustments, activity modifications, supplements with clinical evidence, and any referrals or further investigations that are needed. Delivered within 24 hours of your interpretation session.",
                },
                {
                  num: "04",
                  title: "Fortnightly GP Check-ins (x5, over 90 days)",
                  body: "30-minute video consultations every two weeks. Review of what is working, adjustment of the plan based on how you are responding, and ongoing clinical oversight.",
                },
                {
                  num: "05",
                  title: "Metabolic Reset Guide",
                  body: "Our free guide, which anyone can download, is used alongside your plan. A 21-day GP-authored practical guide covering nutrition, movement, fasting strategy, and the habits that support metabolic recovery.",
                },
              ].map((item, i, arr) => (
                <div
                  key={item.num}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "auto 1fr",
                    gap: 24,
                    alignItems: "start",
                    padding: "28px 0",
                    borderBottom: i < arr.length - 1 ? "1px solid rgba(0,0,0,.07)" : "none",
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      border: "1.5px solid var(--go)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <span style={{ fontSize: ".7rem", fontWeight: 700, color: "var(--go)", fontFamily: "var(--ff-sans)", letterSpacing: ".06em" }}>{item.num}</span>
                  </div>
                  <div>
                    <p className="cg" style={{ fontSize: "1.05rem", fontWeight: 500, color: "var(--sl)", marginBottom: 8 }}>{item.title}</p>
                    <p style={{ fontSize: ".9rem", color: "var(--sl2)", lineHeight: 1.85 }}>{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHO IT IS FOR */}
        <section className="sec bg-iv">
          <div className="wrap" style={{ maxWidth: 860 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
              <div>
                <p className="lbl">Right for you if</p>
                <div className="rule" />
                <ul className="chk">
                  <li>You have had normal blood tests but still feel that something is off</li>
                  <li>You want to understand your cardiovascular and metabolic risk factors</li>
                  <li>You have struggled with energy, weight, mood, or cognition and want a data-led explanation</li>
                  <li>You are approaching midlife and want a clear baseline to track against</li>
                  <li>You want a GP, not a wellness brand, in your corner</li>
                </ul>
              </div>
              <div>
                <p className="lbl">Not right for you if</p>
                <div className="rule" />
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {[
                    "You are looking for a quick fix or a single supplement recommendation",
                    "You are currently under investigation for a serious acute medical condition",
                    "You are not willing to engage with fortnightly check-ins for 90 days",
                  ].map(item => (
                    <li key={item} style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 16 }}>
                      <span style={{ color: "var(--sl3)", marginTop: 2, flexShrink: 0 }}>x</span>
                      <span style={{ fontSize: ".9rem", color: "var(--sl2)", lineHeight: 1.7 }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* INVESTMENT */}
        <section className="sec bg-wh">
          <div className="wrap" style={{ maxWidth: 720, textAlign: "center" }}>
            <p className="lbl">Programme investment</p>
            <div className="rule rule-c" />

            <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap", marginBottom: 40 }}>
              <div style={{ padding: "36px 40px", border: "2px solid var(--fo)", flex: "1", minWidth: 240 }}>
                <p style={{ fontSize: ".7rem", fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--sl3)", marginBottom: 12, fontFamily: "var(--ff-sans)" }}>Full payment</p>
                <p className="cg" style={{ fontSize: "2.8rem", fontWeight: 500, color: "var(--fo)", lineHeight: 1, marginBottom: 8 }}>£1,895</p>
                <p style={{ fontSize: ".82rem", color: "var(--sl2)" }}>Laboratory costs included</p>
              </div>
              <div style={{ padding: "36px 40px", border: "1.5px solid rgba(0,0,0,.12)", flex: "1", minWidth: 240 }}>
                <p style={{ fontSize: ".7rem", fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--sl3)", marginBottom: 12, fontFamily: "var(--ff-sans)" }}>Spread the cost</p>
                <p className="cg" style={{ fontSize: "2.8rem", fontWeight: 500, color: "var(--sl)", lineHeight: 1, marginBottom: 8 }}>3 x £695</p>
                <p style={{ fontSize: ".82rem", color: "var(--sl2)" }}>£2,085 in total, £190 more than paying in full</p>
              </div>
            </div>

            <p style={{ fontSize: ".9rem", color: "var(--sl2)", lineHeight: 1.8, maxWidth: 520, margin: "0 auto 24px" }}>
              We confirm in writing, before you pay, whether the clinic blood draw fee is additional.
            </p>
            <Link href={BOOKING_URL} className="btn btn-fo" style={{ display: "inline-block", marginBottom: 18 }}>
              Book Your Personal Health Review
            </Link>
            <p style={{ fontSize: ".82rem", color: "var(--sl3)", lineHeight: 1.8, maxWidth: 500, margin: "0 auto" }}>
              The Personal Health Review is 30 minutes with Dr Tosin. You receive a written plan, and the GP will tell you if this programme is not right for you. There is no obligation.
            </p>
          </div>
        </section>

        {/* ABOUT DR TOSIN */}
        <section className="sec bg-iv">
          <div className="wrap" style={{ maxWidth: 720 }}>
            <p className="lbl">Your GP</p>
            <div className="rule" />
            <h2 className="cg" style={{ fontSize: "clamp(1.4rem,3vw,2rem)", fontWeight: 500, color: "var(--sl)", lineHeight: 1.2, marginBottom: 16 }}>
              Dr Tosin Taiwo
            </h2>
            <p style={{ fontSize: ".95rem", color: "var(--sl2)", lineHeight: 1.9, marginBottom: 18 }}>
              UK-qualified GP with a special interest in preventive medicine, metabolic health, and longevity medicine. Services run through ThanksDoc's CQC-registered framework. All clinical services are delivered in compliance with UK medical regulation.
            </p>
            <p style={{ fontSize: ".95rem", color: "var(--sl2)", lineHeight: 1.9, marginBottom: 24 }}>
              The Metabolic Turnaround is for people who want regular, structured GP support while they make changes, rather than a single set of results.
            </p>
            <Link href="/about" style={{ fontSize: ".88rem", color: "var(--fo)", textDecoration: "underline", fontFamily: "var(--ff-sans)" }}>
              Read more about Dr Tosin
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section className="sec bg-wh">
          <div className="wrap" style={{ maxWidth: 720 }}>
            <p className="lbl">Questions</p>
            <div className="rule" />
            <div style={{ display: "grid", gap: 24 }}>
              {[
                {
                  q: "Is this available outside London?",
                  a: "Yes. GP sessions are delivered by video anywhere in the UK. Blood is taken at a Randox clinic. Randox does not have a clinic in every county, so you may need to travel.",
                },
                {
                  q: "What happens if results flag something serious?",
                  a: "Your GP will discuss findings with you directly and arrange appropriate referral or follow-up as clinically indicated. This is part of ongoing GP oversight throughout the programme.",
                },
                {
                  q: "Is this regulated?",
                  a: "Yes. Services run through ThanksDoc's CQC-registered framework, and Dr Taiwo is a licensed GP registered with the GMC.",
                },
                {
                  q: "What is the difference between this and a health MOT?",
                  a: "A health MOT is typically a one-off assessment. The Metabolic Turnaround includes interpretation, a personalised plan, and 90 days of ongoing GP-led implementation support. The value is in the follow-through.",
                },
                {
                  q: "Can I use my private health insurance?",
                  a: "Most private health insurance policies do not cover preventive programmes of this kind. We can provide an itemised receipt for tax or accounting purposes if relevant.",
                },
              ].map(({ q, a }) => (
                <div key={q} style={{ padding: "24px 0", borderBottom: "1px solid rgba(0,0,0,.07)" }}>
                  <p className="cg" style={{ fontSize: "1rem", fontWeight: 500, color: "var(--sl)", marginBottom: 10 }}>{q}</p>
                  <p style={{ fontSize: ".9rem", color: "var(--sl2)", lineHeight: 1.85, margin: 0 }}>{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="sec bg-fo" style={{ textAlign: "center" }}>
          <div className="wrap" style={{ maxWidth: 680 }}>
            <p className="lbl" style={{ color: "rgba(200,168,75,.7)" }}>Not sure if this is right for you?</p>
            <div className="rule rule-c" style={{ background: "rgba(200,168,75,.3)" }} />
            <h2 className="cg" style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 500, color: "var(--iv)", lineHeight: 1.15, marginBottom: 16 }}>
              Start with a Personal Health Review.
            </h2>
            <p style={{ fontSize: "1rem", color: "rgba(246,241,232,.7)", lineHeight: 1.9, marginBottom: 36, maxWidth: 500, margin: "0 auto 36px" }}>
              It is £127, takes 30 minutes and includes a written plan. You may not need the full programme.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href={BOOKING_URL} className="btn btn-go">
                Book Your Personal Health Review
              </Link>
              <Link href="/metabolic-quiz" className="btn" style={{ background: "transparent", border: "1.5px solid rgba(246,241,232,.3)", color: "var(--iv)" }}>
                Take the free health questionnaire
              </Link>
            </div>
            <p style={{ fontSize: ".8rem", color: "rgba(246,241,232,.4)", marginTop: 20, lineHeight: 1.6 }}>
              Or call 020 3633 9518, Monday to Friday
            </p>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
