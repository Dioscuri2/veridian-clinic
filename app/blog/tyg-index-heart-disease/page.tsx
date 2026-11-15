import type { Metadata } from "next";
import ClinicalArticleLayout from "@/components/ClinicalArticleLayout";
import Link from "next/link";

const DOI_URL = "https://doi.org/10.1186/s12916-026-05250-8";

export const metadata: Metadata = {
  title: { absolute: "TyG Index and Heart Disease: What a New BMC Medicine Study Shows | Veridian Clinic" },
  description:
    "The TyG index is calculated from fasting triglycerides and fasting glucose. A BMC Medicine study of 31,828 UK adults links higher TyG to ischaemic heart disease. Here is what it does and does not tell you.",
  alternates: {
    canonical: "https://veridianclinic.com/blog/tyg-index-heart-disease",
  },
  openGraph: {
    title: "TyG Index and Heart Disease: What a New BMC Medicine Study Shows | Veridian Clinic",
    description:
      "The TyG index combines fasting triglycerides and fasting glucose. A study of 31,828 UK Biobank adults links higher TyG to ischaemic heart disease. A GP explains what it means.",
    url: "https://veridianclinic.com/blog/tyg-index-heart-disease",
    type: "article",
    images: [
      {
        url: "https://veridianclinic.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Veridian Clinic",
      },
    ],
  },
  keywords: [
    "TyG index",
    "triglyceride glucose index",
    "TyG index heart disease",
    "triglycerides and glucose heart risk",
    "insulin resistance and heart disease UK",
    "ischaemic heart disease risk markers",
    "metabolic blood test UK private",
  ],
};

const paragraph = {
  fontSize: ".96rem",
  color: "var(--sl2)",
  lineHeight: 1.95,
} as const;

const sectionHeading = {
  fontSize: "2rem",
  fontWeight: 500,
  color: "var(--sl)",
} as const;

const refStyle = {
  fontSize: ".8rem",
  color: "var(--sl3)",
  lineHeight: 1.75,
} as const;

const TITLE = "Two numbers already on your blood test, and what a new UK study says they tell you about your heart";

const INTRO =
  "The TyG index is a calculation made from two results most people already have: fasting triglycerides and fasting glucose. It stands in for insulin resistance because it needs no insulin assay. In a BMC Medicine study of 31,828 UK Biobank adults, higher TyG was independently associated with a higher rate of new ischaemic heart disease, which covers angina as well as heart attack.";

const faqs = [
  {
    q: "What is the TyG index?",
    a: "The triglyceride glucose index, usually shortened to TyG, is a calculation rather than a test you can order. It is made from two results most people already have, fasting triglycerides and fasting glucose, and it stands in for insulin resistance because it needs no insulin assay.",
  },
  {
    q: "Does a high TyG index mean I will get heart disease?",
    a: "No. In the study, higher TyG and the versions of it combined with body shape measures were independently associated with a higher rate of new ischaemic heart disease. The authors state that this is an observational cohort, so it shows association and cannot establish cause, and that the blood results came from a single baseline sample, which measures one morning rather than a trend.",
  },
  {
    q: "Which blood tests measure the two numbers behind TyG?",
    a: "Fasting triglycerides and fasting glucose are both measured on our metabolic panels, including Weight & Metabolism, where HbA1c, fasting insulin, C peptide, adiponectin, ApoB and Lp(a) sit alongside them. Our Cardiovascular panel measures triglycerides with HbA1c rather than fasting glucose.",
  },
  {
    q: "Can insulin resistance be improved?",
    a: "Insulin resistance is modifiable. NICE public health guidance PH38 recommends intensive lifestyle-change programmes covering diet, physical activity and weight for adults at high risk of type 2 diabetes, and the markers above are the ones that move when those changes are sustained. In some people the picture improves far enough to describe metabolic syndrome as being in remission.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: INTRO,
  author: { "@type": "Person", "@id": "https://veridianclinic.com/about#dr-tosin-taiwo", name: "Dr Oluwatosin Taiwo", url: "https://veridianclinic.com/about" },
  publisher: {
    "@type": "Organization",
    name: "Veridian Clinic",
    url: "https://veridianclinic.com",
    logo: { "@type": "ImageObject", url: "https://veridianclinic.com/og-image.jpg" },
  },
  datePublished: "2026-11-15",
  dateModified: "2026-11-15",
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://veridianclinic.com/blog/tyg-index-heart-disease" },
  image: "https://veridianclinic.com/og-image.jpg",
  citation: DOI_URL,
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function TygIndexHeartDiseasePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ClinicalArticleLayout
        datePublished="2026-11-15"
        dateModified="2026-11-15"
        title={TITLE}
        intro={INTRO}
        ctas={[
          { href: "/blood-tests/metabolic-weight", label: "See the Weight & Metabolism panel →" },
        ]}
      >
        <p style={paragraph}>
          A study published in <em>BMC Medicine</em> has looked at what happens, structurally, inside the hearts of middle-aged adults whose fasting triglycerides and fasting glucose are both drifting upward.
        </p>
        <p style={paragraph}>
          The researchers used the triglyceride glucose index, usually shortened to TyG. It is a calculation rather than a test you can order, made from two results most people already have: fasting triglycerides and fasting glucose. It stands in for insulin resistance, because it needs no insulin assay.
        </p>
        <p style={paragraph}>
          They followed 31,828 UK Biobank participants who had no known ischaemic heart disease at the start, and who had all had a cardiac MRI scan at baseline. Over follow-up, 1,768 went on to develop ischaemic heart disease. That term covers angina as well as heart attack, so it is broader than the headlines on this study suggest.
        </p>

        <h2 className="cg" style={sectionHeading}>What did the study find?</h2>
        <p style={paragraph}>
          Higher TyG, and the versions of it combined with body shape measures, were independently associated with a higher rate of new ischaemic heart disease. The version combining TyG with waist to height ratio was the strongest of the four tested, though the four sat close together.
        </p>
        <p style={paragraph}>
          The mediation analysis went further. Chamber measurements from the MRI scans accounted for part of the link. The largest single contributor was maximum left atrial volume, at about a fifth of the association, followed by right ventricular end diastolic volume. The heart appears to have already changed shape before anything shows up as a symptom.
        </p>
        <p style={paragraph}>
          Two cautions, both of which the authors state themselves. This is an observational cohort, so it shows association and cannot establish cause. And the blood results came from a single baseline sample, which measures one morning rather than a trend.
        </p>

        <h2 className="cg" style={sectionHeading}>Why does this matter in a clinic?</h2>
        <p style={paragraph}>
          Nobody needs a new test for this. Fasting triglycerides and fasting glucose are both measured on our metabolic panels, including{" "}
          <Link href="/blood-tests/metabolic-weight" style={{ color: "var(--go)", textDecoration: "underline" }}>Weight &amp; Metabolism</Link>
          , where HbA1c, fasting insulin, C peptide, adiponectin, ApoB and Lp(a) sit alongside them. Our Cardiovascular panel measures triglycerides with HbA1c rather than fasting glucose.
        </p>
        <p style={paragraph}>
          What the study supports is paying attention to triglycerides and glucose together, in someone who is well, rather than waiting for either to cross a diagnostic threshold on its own. Metabolic assessment exists to find that drift early enough that it is still worth doing something about, and to review the pattern with a GP who can put it in the context of your blood pressure, your waist measurement and your family history.
        </p>
        <p style={paragraph}>
          Insulin resistance is modifiable. NICE public health guidance PH38 recommends intensive lifestyle-change programmes covering diet, physical activity and weight for adults at high risk of type 2 diabetes, and the markers above are the ones that move when those changes are sustained. In some people the picture improves far enough to describe metabolic syndrome as being in remission.
        </p>

        <h2 className="cg" style={sectionHeading}>When not to wait for a blood test</h2>
        <p style={paragraph}>
          Call 999 now if you have chest pain or chest tightness, breathlessness at rest, pain spreading to the arm, neck or jaw, or you feel faint and clammy alongside any of these. Blood tests have no role in an emergency. If you have new breathlessness on exertion, or chest discomfort that comes on with activity, contact your GP or NHS 111 the same day.
        </p>
        <p style={paragraph}>
          Our services are for adults aged 18 and over, and they sit alongside your NHS GP rather than replacing them. Private testing does not affect your NHS registration or your right to NHS care.
        </p>

        <h2 className="cg" style={sectionHeading}>Frequently asked questions</h2>

        <div style={{ display: "grid", gap: 18 }}>
          {faqs.map(({ q, a }) => (
            <div key={q} style={{ borderTop: "1px solid rgba(44,42,38,.08)", paddingTop: 16 }}>
              <p style={{ fontSize: ".96rem", fontWeight: 600, color: "var(--sl)", marginBottom: 8, lineHeight: 1.5 }}>{q}</p>
              <p style={{ fontSize: ".9rem", color: "var(--sl2)", lineHeight: 1.9 }}>{a}</p>
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid rgba(0,0,0,.08)", paddingTop: 20, marginTop: 8 }}>
          <p style={{ ...refStyle, fontWeight: 600, color: "var(--sl2)", marginBottom: 8 }}>References</p>
          <ol style={{ ...refStyle, paddingLeft: 18, margin: 0 }}>
            <li style={{ marginBottom: 6 }}>
              Fan Z, Liu X, Shi T, et al. A structural cardiac pathway mediates the risk of ischemic heart disease from TyG-related indices: A prospective cohort study. <em>BMC Medicine</em>, published 18 September 2026. DOI{" "}
              <a href={DOI_URL} target="_blank" rel="noopener noreferrer" style={{ color: "var(--go)" }}>10.1186/s12916-026-05250-8</a>
            </li>
          </ol>
        </div>

        <p style={{ fontSize: ".9rem", color: "var(--sl3)", lineHeight: 1.8, borderTop: "1px solid rgba(0,0,0,.08)", paddingTop: 16, marginTop: 24 }}>
          Related reading:{" "}
          <Link href="/blog/fast-insulin" style={{ color: "var(--go)", textDecoration: "underline" }}>
            Fasting insulin and early metabolic dysfunction
          </Link>
          {" · "}
          <Link href="/blog/lipoprotein-a-apob-triglycerides" style={{ color: "var(--go)", textDecoration: "underline" }}>
            Lp(a), ApoB, and triglycerides: the triple cardiovascular threat
          </Link>
          {" · "}
          <Link href="/blog/apob-vs-ldl" style={{ color: "var(--go)", textDecoration: "underline" }}>
            ApoB vs LDL: cardiovascular risk markers explained
          </Link>
        </p>
      </ClinicalArticleLayout>
    </>
  );
}
