import type { Metadata } from "next";
import ClinicalArticleLayout from "@/components/ClinicalArticleLayout";
import Link from "next/link";
import { bookUrl, TOTAL } from "@/data/panels";
import PanelCost from "@/components/PanelCost";

const description = `Our broadest private blood panel, covering metabolic health, cardiovascular risk, inflammation, organ function and hormones, with a GP-written report. ${TOTAL["longevity-panel"]} in total.`;

export const metadata: Metadata = {
  title: { absolute: "Longevity Blood Panel UK: GP-Reviewed | Veridian Clinic" },
  description,
  alternates: { canonical: "https://veridianclinic.com/blood-tests/biological-age" },
  openGraph: {
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Veridian Clinic" }],
    title: "Longevity Blood Panel UK | Veridian Clinic",
    description,
    url: "https://veridianclinic.com/blood-tests/biological-age",
    type: "article",
  },
};

const paragraph = { fontSize: ".96rem", color: "var(--sl2)", lineHeight: 1.95 } as const;
const sectionHeading = { fontSize: "2rem", fontWeight: 500, color: "var(--sl)" } as const;
const callout = { padding: "18px 20px", background: "var(--iv)", borderLeft: "3px solid var(--go)" } as const;

const schema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Longevity Blood Panel UK",
  description,
  author: { "@type": "Person", "@id": "https://veridianclinic.com/about#dr-tosin-taiwo", name: "Dr Oluwatosin Taiwo", url: "https://veridianclinic.com/about" },
  publisher: {
    "@type": "Organization",
    name: "Veridian Clinic",
    url: "https://veridianclinic.com",
    logo: { "@type": "ImageObject", url: "https://veridianclinic.com/og-image.jpg" },
  },
  datePublished: "2026-05-11",
  dateModified: "2026-12-25",
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://veridianclinic.com/blood-tests/biological-age" },
  image: "https://veridianclinic.com/og-image.jpg",
};

export default function BiologicalAgeTestPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ClinicalArticleLayout
        eyebrow="Private Blood Tests UK"
        title="Veridian Longevity Plus: our broadest blood test, read by a GP"
        intro="More than 150 data points across your metabolic health, cardiovascular risk, inflammation, organ function, hormones and nutrition, brought together in one GP-written report with a clear order of priorities."
        ctas={[
          { href: bookUrl("longevity-panel"), label: `Book Veridian Longevity Plus ${TOTAL["longevity-panel"]} →` },
          { href: "/discovery-call", label: "Not sure? Start with a Personal Health Review →", variant: "secondary" },
        ]}
      >
        <PanelCost slug="longevity-panel" />

        <h2 className="cg" style={sectionHeading}>What it can and cannot tell you</h2>
        <p style={paragraph}>
          A wide blood panel is useful when you want one well-documented picture of your health to work from and return to. It can show results outside the expected range, patterns that make sense when read together, and things worth checking again.
        </p>
        <div style={callout}>
          <p style={{ fontSize: ".88rem", color: "var(--sl2)", lineHeight: 1.8 }}>
            <strong style={{ color: "var(--fo)" }}>We do not give you a &apos;biological age&apos;.</strong> No single number from a blood test reliably tells you how old your body is or how long you will live. The panel does not diagnose or rule out disease on its own, and a broad panel can also find small variations that turn out not to matter. A GP explains which results count for you.
          </p>
        </div>

        <h2 className="cg" style={sectionHeading}>What the panel covers</h2>
        <ul className="chk">
          <li><strong>Metabolic health:</strong> Fasting glucose, HbA1c, fasting insulin and HOMA-IR (calculated), triglycerides, uric acid and liver enzymes.</li>
          <li><strong>Cardiovascular risk:</strong> ApoB, Lp(a), small dense LDL, homocysteine and the full cholesterol profile.</li>
          <li><strong>Inflammation:</strong> CRP and hs-CRP, ferritin and immunoglobulins.</li>
          <li><strong>Organ function:</strong> Kidney function including cystatin C and eGFR, liver function, pancreatic enzymes and thyroid function with antibodies.</li>
          <li><strong>Hormones:</strong> Testosterone (total, with free testosterone calculated from SHBG), SHBG, oestradiol, progesterone, FSH, LH and prolactin.</li>
          <li><strong>Nutrition:</strong> Vitamin D, B12, folate, iron studies, magnesium and the Omega-3 Index.</li>
          <li><strong>Digestive health:</strong> H. pylori antibodies and anti-TTG, a screening marker for coeliac disease.</li>
        </ul>

        <h2 className="cg" style={sectionHeading}>Who it may suit</h2>
        <ul className="chk">
          <li>Adults who want a thorough baseline to compare with in future years.</li>
          <li>People with a family history of early heart disease or type 2 diabetes who want to talk through their own risk factors.</li>
          <li>People who already know, usually after talking to a GP, that a narrower panel would not answer their question.</li>
        </ul>
        <p style={paragraph}>
          Many people do not need a panel this broad. If you are unsure, the{" "}
          <Link href="/discovery-call" style={{ color: "var(--go)", textDecoration: "underline" }}>Personal Health Review</Link>{" "}
          is a consultation with a GP, not a blood test, and it will tell you whether testing would change anything for you.
        </p>

        <h2 className="cg" style={sectionHeading}>Working alongside your GP and specialists</h2>
        <p style={paragraph}>
          Veridian complements, rather than replaces, your NHS or regular GP care. If you live with an existing condition, including heart conditions, you&apos;re very welcome. We&apos;ll review your history and medication and offer guidance, and any changes to your established treatment stay with your GP and specialists, with whom we&apos;re happy to share a summary.
        </p>

        <h2 className="cg" style={sectionHeading}>What you receive</h2>
        <ul className="chk">
          <li>Your results from a nationally accredited UK laboratory.</li>
          <li>A GP-written report explaining the results that matter for you, in plain English.</li>
          <li>A prioritised action plan, including what is worth repeating and when.</li>
          <li>A 15-minute results consultation with a GP, included in the price.</li>
          <li>Advice on anything that should go back to your NHS GP or a specialist.</li>
        </ul>

        <p style={{ fontSize: ".9rem", color: "var(--sl3)", lineHeight: 1.8, borderTop: "1px solid rgba(0,0,0,.08)", paddingTop: 16 }}>
          Related reading:{" "}
          <Link href="/blog/lipoprotein-a-apob-triglycerides" style={{ color: "var(--go)", textDecoration: "underline" }}>
            Lp(a), ApoB and triglycerides: the triple cardiovascular threat
          </Link>
          {" · "}
          <Link href="/blog/reversing-metabolic-syndrome" style={{ color: "var(--go)", textDecoration: "underline" }}>
            Metabolic syndrome remission: what the evidence supports
          </Link>
          {" · "}
          <Link href="/blog/apob-vs-ldl" style={{ color: "var(--go)", textDecoration: "underline" }}>
            ApoB vs LDL: cardiovascular particle count explained
          </Link>
        </p>

        {/* Related tests */}
        <div style={{ borderTop: "1px solid rgba(0,0,0,.08)", paddingTop: 24, marginTop: 8 }}>
          <p style={{ fontSize: ".72rem", fontWeight: 700, letterSpacing: ".2em", textTransform: "uppercase", color: "var(--go)", marginBottom: 16 }}>Related Tests</p>
          <div style={{ display: "grid", gap: 10 }}>
            {[
              { href: "/blood-tests/lipoprotein-a", label: "Lipoprotein(a) Test", note: `From ${TOTAL["metabolic-weight"]} (Weight & Metabolism)` },
              { href: "/blood-tests/apob", label: "ApoB Blood Test", note: `From ${TOTAL["metabolic-weight"]} (Weight & Metabolism)` },
              { href: "/blood-tests/fasting-insulin", label: "Fasting Insulin Test", note: `From ${TOTAL["metabolic-weight"]} (Weight & Metabolism)` },
              { href: "/blood-tests/fatigue-energy", label: "Energy & Fatigue Panel", note: TOTAL["fatigue-energy"] },
              { href: "/blood-tests/optimiser-baseline", label: "Optimiser's Baseline", note: TOTAL["optimiser-baseline"] },
              { href: "/assessments", label: "View All Panels & Pricing", note: "Assessments" },
            ].map((t) => (
              <Link key={t.href} href={t.href} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", background: "var(--iv)", border: "1px solid rgba(0,0,0,.07)", textDecoration: "none" }}>
                <span style={{ fontSize: ".88rem", color: "var(--sl)", fontWeight: 500 }}>{t.label}</span>
                <span style={{ fontSize: ".78rem", color: "var(--sl3)" }}>{t.note} →</span>
              </Link>
            ))}
          </div>
        </div>
      </ClinicalArticleLayout>
    </>
  );
}
