import type { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FONTS, CSS } from "@/components/globalStyles";
import { getPanel, priceBreakdown, bookUrl, TOTAL } from "@/data/panels";
import PanelCost from "@/components/PanelCost";

const PAGE_URL = "https://veridianclinic.com/tired-all-the-time-blood-tests-normal";

export const metadata: Metadata = {
  title: { absolute: "Tired All The Time But Blood Tests Normal? What Standard Panels Miss | Veridian Clinic" },
  description:
    `Still exhausted after being told your blood tests are normal? A standard fatigue panel rarely includes free T3, thyroid antibodies, fasting insulin, C-peptide, transferrin saturation or vitamin D. Our GP-reviewed Energy & Fatigue panel measures all of them. ${TOTAL["fatigue-energy"]}.`,
  alternates: { canonical: PAGE_URL },
  openGraph: { images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Veridian Clinic" }],
    title: "Tired All The Time But Blood Tests Normal? What Standard Panels Miss",
    description:
      `Normal bloods and persistent exhaustion are not a contradiction. See which fatigue markers a standard panel leaves out, and what a fuller GP-reviewed panel measures instead. ${TOTAL["fatigue-energy"]}.`,
    url: PAGE_URL,
    type: "article",
    locale: "en_GB",
  },
  keywords: [
    "tired all the time blood tests normal",
    "always tired but blood tests normal",
    "exhausted but bloods came back normal",
    "normal blood test still tired UK",
    "unexplained fatigue blood test UK",
    "what tests to ask for when tired",
    "free T3 test UK",
    "thyroid antibodies test UK",
    "fasting insulin test UK",
    "transferrin saturation test UK",
    "private fatigue blood test UK",
  ],
};

const PRICE = TOTAL["fatigue-energy"];

const paragraph = { fontSize: "clamp(.92rem,2vw,1rem)", color: "var(--sl2)", lineHeight: 1.95, maxWidth: 720 } as const;
const h2Style = { fontSize: "clamp(1.5rem,3.4vw,2.1rem)", fontWeight: 500, color: "var(--sl)", lineHeight: 1.25, marginBottom: 14 } as const;
const listStyle = { fontSize: "clamp(.88rem,1.9vw,.95rem)", color: "var(--sl2)", lineHeight: 1.9, maxWidth: 720 } as const;

/** Markers a typical NHS fatigue workup covers, and the ones it usually does not. */
const standardPanel = [
  "Full blood count, to look for anaemia and obvious infection or blood disorders.",
  "TSH on its own, to look for an underactive or overactive thyroid gland.",
  "Ferritin, often as a single number with no other iron marker beside it.",
  "Vitamin B12, sometimes, and usually only if anaemia or neurological symptoms are mentioned.",
  "Kidney and liver function and glucose or HbA1c, depending on your history and local pathway.",
];

const rarelyIncluded = [
  {
    marker: "Free T3",
    why: "TSH is a pituitary signal and free T4 is the storage hormone. Free T3 is the active one your cells use. If you convert T4 to T3 poorly, your TSH and free T4 can both read normal while the hormone doing the work sits at the bottom of the range.",
  },
  {
    marker: "Thyroid antibodies (anti-TPO and anti-thyroglobulin)",
    why: "These show autoimmune activity against the thyroid gland. That process can run quietly for years while TSH stays inside the reference range. Finding raised antibodies does not change the TSH result, but it explains it, and it changes what happens next and how often you should be retested.",
  },
  {
    marker: "Fasting insulin and C-peptide",
    why: "Both show how hard your pancreas is working to keep glucose normal. In the early phase of insulin resistance, glucose and HbA1c are still perfectly normal precisely because insulin is running high to hold them there. Measuring only glucose reads the outcome and misses the effort.",
  },
  {
    marker: "Transferrin saturation, TIBC, serum iron and transferrin",
    why: "Ferritin alone can mislead in both directions. It is an acute phase protein, so it rises with inflammation and can look reassuring in someone who is genuinely iron depleted. Transferrin saturation and TIBC show whether iron is available to be used, rather than only how much sits in storage.",
  },
  {
    marker: "Vitamin D",
    why: "Deficiency is common in the UK, is a real and correctable contributor to low energy and low mood, and is not part of most routine fatigue screening because it is not usually the thing being ruled out.",
  },
];

const whoFor = [
  "You have had a GP fatigue workup, been told the results are normal, and you are still exhausted.",
  "Your energy falls away through the afternoon, or crashes after meals.",
  "You have brain fog, poor concentration or word-finding difficulty alongside the tiredness.",
  "You have hair thinning, cold hands and feet, or unexplained weight change with the fatigue.",
  "You are already treated for thyroid disease, your TSH is in range, and you still do not feel well.",
  "You want a written interpretation from a GP rather than a PDF of numbers to work out on your own.",
];

const included = [
  "Full blood count including haemoglobin, haematocrit, red cell indices, platelets and the full white cell differential.",
  "Complete thyroid picture: TSH, free T4, free T3, anti-TPO antibodies and anti-thyroglobulin antibodies.",
  "Ferritin with full iron studies: serum iron, transferrin, TIBC and transferrin saturation.",
  "Vitamin B12, folate and vitamin D.",
  "Fasting insulin, C-peptide, glucose and HbA1c.",
  "Uric acid and CRP.",
  "Magnesium, adjusted calcium, phosphate, albumin and alkaline phosphatase.",
  "Kidney function including creatinine, urea, eGFR and cystatin C.",
  "A GP-reviewed written report interpreting every marker against your symptoms, with a prioritised action plan.",
  "A 15 minute results consultation with Dr Taiwo, included in the price.",
  "Nationally accredited UK laboratory.",
];

const faqs = [
  {
    q: "My blood tests were normal. Does that mean nothing is wrong?",
    a: "It means nothing was found by the tests that were run, which is a narrower statement than nothing is wrong. A standard fatigue panel is designed to answer a specific set of questions: are you anaemic, is your thyroid gland failing, is your kidney or liver function abnormal. If the answer to all of those is no, the result is correctly reported as normal. It does not tell you about free T3, thyroid antibodies, fasting insulin, C-peptide, transferrin saturation or vitamin D, because those were not measured.",
  },
  {
    q: "Did my GP do something wrong?",
    a: "No. NHS fatigue investigation is designed to detect and exclude serious and common causes efficiently, at population scale, with finite resources. It does that job well and it is the right first step. Characterising borderline and early physiology in someone whose serious causes have already been excluded is a different question, and it is the one this panel answers. Your GP remains the right person to speak to about anything abnormal we find.",
  },
  {
    q: "What is actually in the panel?",
    a: "Over forty analytes, listed in full on this page and on the panel detail page. Everything we describe is on the laboratory requisition we send. The panel does not measure cortisol, testosterone or the sex hormones.",
  },
  {
    q: "How much is it and what do I get?",
    a: `The Energy & Fatigue panel is ${PRICE} in total: ${priceBreakdown(getPanel("fatigue-energy")!)}. That includes the full analyte list, a written report reviewed by a GP that works through each marker in the context of your symptoms and tells you what to address first, and a 15 minute results consultation with Dr Taiwo. You do not need to buy anything else to understand your results.`,
  },
  {
    q: "Can I speak to a doctor about my results?",
    a: `Yes, and it is included. The ${PRICE} panel comes with a 15 minute results consultation with Dr Taiwo, so you can work through the report out loud, ask what the borderline numbers mean for you specifically, and decide what to change first. Nothing in your report depends on buying an extra appointment.`,
  },
  {
    q: "Can I speak to a doctor before I book?",
    a: "Yes, separately. The Personal Health Review is a 30-minute live consultation with Dr Taiwo at £127, and it can be booked before or after testing. It is entirely optional and sits on top of the results consultation already included in the panel. If your symptom picture points somewhere this panel cannot look, we would rather tell you that on a call than sell you the wrong test.",
  },
  {
    q: "How quickly do results come back?",
    a: "Results are typically returned within 3 to 5 working days of the laboratory receiving your sample, followed by the written GP interpretation.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Tired All The Time But Blood Tests Normal? What Standard Panels Miss",
  description:
    "Why persistent fatigue and a normal blood test result are not a contradiction, which fatigue markers a standard NHS panel does not include, and what a fuller GP-reviewed panel measures instead.",
  author: { "@type": "Person", "@id": "https://veridianclinic.com/about#dr-tosin-taiwo", name: "Dr Oluwatosin Taiwo", url: "https://veridianclinic.com/about" },
  publisher: {
    "@type": "Organization",
    name: "Veridian Clinic",
    url: "https://veridianclinic.com",
    logo: { "@type": "ImageObject", url: "https://veridianclinic.com/og-image.jpg" },
  },
  datePublished: "2026-11-15",
  dateModified: "2026-11-15",
  mainEntityOfPage: { "@type": "WebPage", "@id": PAGE_URL },
  image: "https://veridianclinic.com/og-image.jpg",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function TiredAllTheTimeBloodTestsNormalPage() {
  return (
    <>
      <style>{FONTS + CSS}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navigation />
      <main style={{ paddingTop: "var(--nav-h)" }}>

        {/* Hero */}
        <section className="sec bg-iv" style={{ paddingBottom: 0 }}>
          <div className="wrap" style={{ maxWidth: 860 }}>
            <p className="lbl a1">Tired all the time &middot; Blood tests normal</p>
            <div className="rule a1" />
            <h1 className="cg a2" style={{ fontSize: "clamp(2.1rem,5vw,3.5rem)", fontWeight: 500, color: "var(--sl)", lineHeight: 1.15, marginBottom: 16 }}>
              Tired all the time, and your blood tests came back normal.
            </h1>
            <p className="a3" style={{ ...paragraph, maxWidth: 680, marginBottom: 22 }}>
              Both of those things can be true at once. A normal result covers only the tests that were run. This page sets out which fatigue markers a standard panel usually leaves out, why each one changes the picture, and what to do next.
            </p>
            <div className="a3" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href={bookUrl("fatigue-energy")} className="btn btn-fo">Book the Energy &amp; Fatigue Panel, {PRICE} total →</a>
              <Link href="/blood-tests/fatigue-energy" className="btn btn-ol">See the full panel detail</Link>
            </div>
          </div>
        </section>

        {/* The problem, in the reader's words */}
        <section className="sec bg-iv">
          <div className="wrap" style={{ maxWidth: 860 }}>
            <h2 className="cg" style={h2Style}>You are not imagining it, and you are not making a fuss</h2>
            <p style={paragraph}>
              You wake up already tired. You get through the day on caffeine and willpower, and by mid-afternoon your concentration is gone. You cancel things you used to enjoy because the thought of them is exhausting. You went to your GP, which was the right thing to do. You had bloods taken. A few days later somebody told you the results were normal, and possibly suggested stress, low mood, or better sleep.
            </p>
            <p style={paragraph}>
              None of that matched how you feel. So you are here, typing the thing you have been thinking for weeks: tired all the time, blood tests normal. That search comes from a real and specific gap.
            </p>
            <div style={{ padding: "20px 24px", background: "rgba(200,168,75,.08)", borderLeft: "2px solid var(--go)", marginTop: 24, maxWidth: 720 }}>
              <p style={{ fontSize: ".7rem", fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--go)", marginBottom: 8 }}>
                What a normal result means
              </p>
              <p style={{ fontSize: "clamp(.88rem,1.9vw,.94rem)", color: "var(--sl2)", lineHeight: 1.85 }}>
                A blood test can be entirely accurate about the questions it was asked, and still not have asked the question that explains your symptoms.
              </p>
            </div>
          </div>
        </section>

        {/* Standard vs this panel */}
        <section className="sec bg-wh">
          <div className="wrap" style={{ maxWidth: 860 }}>
            <p className="lbl">What was probably measured</p>
            <div className="rule" />
            <h2 className="cg" style={{ ...h2Style, marginTop: 8 }}>A standard fatigue panel, and what it is built to do</h2>
            <p style={paragraph}>
              NHS fatigue investigation is designed to find and exclude the serious and the common, quickly, across a whole population, with finite laboratory budgets. It is good at that, and it is genuinely the right first step. A typical panel covers:
            </p>
            <ul className="chk" style={listStyle}>
              {standardPanel.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p style={paragraph}>
              If all of that comes back unremarkable, the report is correctly labelled normal. Anaemia, overt thyroid failure and kidney or liver problems are all excluded, and that is worth knowing before anything else.
            </p>
            <p style={paragraph}>
              What it does not do is characterise the borderline physiology underneath, because that was never the question it was asked. Below are the markers that are rarely part of a first-line fatigue workup, and what each one adds.
            </p>
          </div>
        </section>

        {/* What each additional marker tells you */}
        <section className="sec bg-iv">
          <div className="wrap" style={{ maxWidth: 860 }}>
            <p className="lbl">What a standard panel rarely includes</p>
            <div className="rule" />
            <h2 className="cg" style={{ ...h2Style, marginTop: 8 }}>Five things your results may never have looked at</h2>
            <div style={{ marginTop: 8 }}>
              {rarelyIncluded.map((m) => (
                <div key={m.marker} style={{ padding: "24px 0", borderBottom: "1px solid rgba(0,0,0,.07)" }}>
                  <h3 className="cg" style={{ fontSize: "clamp(1.05rem,2.4vw,1.35rem)", fontWeight: 500, color: "var(--sl)", lineHeight: 1.3, marginBottom: 10 }}>
                    {m.marker}
                  </h3>
                  <p style={{ fontSize: "clamp(.88rem,1.9vw,.95rem)", color: "var(--sl2)", lineHeight: 1.85, maxWidth: 700 }}>{m.why}</p>
                </div>
              ))}
            </div>
            <p style={{ ...paragraph, marginTop: 24 }}>
              These are ordinary laboratory tests. They are not on the standard fatigue request form because that form answers a different question on a different budget.
            </p>
          </div>
        </section>

        {/* Red flags */}
        <section className="sec bg-wh">
          <div className="wrap" style={{ maxWidth: 860 }}>
            <div style={{ padding: "24px 26px", background: "var(--iv)", borderLeft: "3px solid var(--red)" }}>
              <p style={{ fontSize: ".7rem", fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--red)", marginBottom: 10 }}>
                Read this first &middot; When fatigue needs same-day NHS assessment
              </p>
              <p style={{ fontSize: "clamp(.9rem,1.9vw,.96rem)", color: "var(--sl2)", lineHeight: 1.9, marginBottom: 12 }}>
                A private panel booked for next week is the wrong answer if any of the following applies to you. Call 999 now for chest pain or breathlessness at rest. For anything else on this list, contact your GP practice or NHS 111 today.
              </p>
              <ul style={{ fontSize: "clamp(.88rem,1.9vw,.94rem)", color: "var(--sl2)", lineHeight: 1.9, paddingLeft: 20, marginBottom: 12 }}>
                <li style={{ marginBottom: 6 }}>Unintentional weight loss.</li>
                <li style={{ marginBottom: 6 }}>Drenching night sweats.</li>
                <li style={{ marginBottom: 6 }}>Coughing up blood.</li>
                <li style={{ marginBottom: 6 }}>A new lump anywhere.</li>
                <li style={{ marginBottom: 6 }}>Blood in your stool or urine.</li>
                <li style={{ marginBottom: 6 }}>Breathlessness at rest, or chest pain. Call 999.</li>
                <li>Fatigue that came on abruptly and is getting worse by the day.</li>
              </ul>
              <p style={{ fontSize: "clamp(.88rem,1.9vw,.94rem)", color: "var(--sl2)", lineHeight: 1.9 }}>
                This panel is for persistent, stable fatigue that has already been assessed and not explained. Please deal with the urgent thing first. We will still be here afterwards.
              </p>
            </div>
          </div>
        </section>

        {/* Who it is for */}
        <section className="sec bg-iv">
          <div className="wrap" style={{ maxWidth: 860 }}>
            <p className="lbl">Who this is for</p>
            <div className="rule" />
            <h2 className="cg" style={{ ...h2Style, marginTop: 8 }}>This panel is built for one specific situation</h2>
            <ul className="chk" style={listStyle}>
              {whoFor.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
            <p style={{ ...paragraph, marginTop: 20 }}>
              Some pictures need a different panel. This one does not measure cortisol, testosterone or the sex hormones. If yours is morning-heavy exhaustion with weight redistribution, or fatigue alongside low libido and loss of muscle, a different panel is the right one and we will say so. You can see the alternatives on{" "}
              <Link href="/blood-tests/fatigue-energy" style={{ color: "var(--go)", textDecoration: "underline" }}>the panel detail page</Link>, or ask on a call before you spend anything.
            </p>
          </div>
        </section>

        {/* The offer */}
        <section className="sec bg-wh">
          <div className="wrap" style={{ maxWidth: 860 }}>
            <p className="lbl">The panel</p>
            <div className="rule" />
            <article style={{ padding: "30px 26px", background: "var(--iv)", border: "1px solid rgba(0,0,0,.08)", marginTop: 8 }}>
              <span className="badge">Energy &amp; Fatigue &middot; {PRICE}</span>
              <h2 className="cg" style={{ ...h2Style, margin: "14px 0 10px" }}>
                Over forty analytes, read by a GP against your symptoms
              </h2>
              <p style={{ fontSize: "clamp(.9rem,1.9vw,.96rem)", color: "var(--sl2)", lineHeight: 1.9, maxWidth: 700, marginBottom: 18 }}>
                One panel, not a ladder of them. Every marker listed below is on the laboratory requisition we send, and we do not describe anything we cannot measure.
              </p>
              <ul className="chk" style={listStyle}>
                {included.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <div style={{ marginTop: 22 }}><PanelCost slug="fatigue-energy" /></div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 26 }}>
                <a href={bookUrl("fatigue-energy")} className="btn btn-fo">Book the Energy &amp; Fatigue Panel, {PRICE} total →</a>
                <Link href="/blood-tests/fatigue-energy" className="btn btn-ol">Read the full panel detail</Link>
              </div>
            </article>

            <div style={{ display: "grid", gap: 10, marginTop: 20 }}>
              <Link href="/discovery-call" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", background: "var(--iv)", border: "1px solid rgba(0,0,0,.07)", textDecoration: "none" }}>
                <span style={{ fontSize: ".9rem", color: "var(--sl)", fontWeight: 500 }}>Would rather talk it through first? A Personal Health Review is 30 minutes with Dr Taiwo</span>
                <span style={{ fontSize: ".8rem", color: "var(--sl3)" }}>£127 →</span>
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="sec bg-iv">
          <div className="wrap" style={{ maxWidth: 760 }}>
            <p className="lbl">Questions people ask at this point</p>
            <div className="rule" />
            <div style={{ marginTop: 8 }}>
              {faqs.map((f) => (
                <div key={f.q} style={{ padding: "22px 0", borderBottom: "1px solid rgba(0,0,0,.07)" }}>
                  <h3 style={{ fontSize: "clamp(.94rem,2vw,1.02rem)", fontWeight: 600, color: "var(--sl)", marginBottom: 8 }}>{f.q}</h3>
                  <p style={{ fontSize: "clamp(.86rem,1.9vw,.92rem)", color: "var(--sl2)", lineHeight: 1.85 }}>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="sec bg-wh">
          <div className="wrap" style={{ maxWidth: 720, textAlign: "center" }}>
            <p className="lbl">Next step</p>
            <div className="rule rule-c" />
            <h2 className="cg" style={{ fontSize: "clamp(1.7rem,4vw,2.6rem)", fontWeight: 500, color: "var(--sl)", lineHeight: 1.2, marginBottom: 14 }}>
              Ask the questions your last blood test did not ask.
            </h2>
            <p style={{ fontSize: "clamp(.9rem,2vw,.98rem)", color: "var(--sl2)", lineHeight: 1.9, maxWidth: 540, margin: "0 auto 28px" }}>
              The Energy &amp; Fatigue panel measures the markers a standard workup leaves out, and a GP writes up what they mean for you and what to change first.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <a href={bookUrl("fatigue-energy")} className="btn btn-fo">Book the Panel {PRICE} →</a>
              <Link href="/discovery-call" className="btn btn-ol">Talk to a GP first &middot; £127</Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
