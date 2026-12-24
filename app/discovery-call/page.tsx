import type { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { REVIEW_HEADLINE, REVIEW_INTRO, REVIEW_NAME, ReviewBlueprint, ReviewDoctor, ReviewInclusions, ReviewPillars, ReviewQuestions, ReviewSteps, ReviewUses, SafetyNotice, reviewFaqs } from "@/components/ReviewSections";
import { FONTS, CSS } from "@/components/globalStyles";
import { bookUrl, formatPrice, getPanel } from "@/data/panels";

// Booked in ThanksDoc as "Discovery Core". The per-service link is the only one
// where the QUIZRATE code can be entered.
const BOOK_HREF = bookUrl("discovery");
const rate = formatPrice(getPanel("metabolic-discovery")!);

const title = "Personal Health Review with a GP";
const description = "A 30-minute private video consultation with a practising GP, with a written Personal Health Blueprint and 90-day plan. Adults 18 and over, UK-wide.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://veridianclinic.com/discovery-call" },
  openGraph: { type: "website", locale: "en_GB", siteName: "Veridian Clinic", url: "https://veridianclinic.com/discovery-call", title: `${title} | Veridian Clinic`, description, images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Veridian Clinic" }] },
};

export default function DiscoveryCallPage() {
  return (
    <>
      <style>{FONTS + CSS}</style>
      <Navigation />
      <main style={{ paddingTop: "var(--nav-h)" }}>
        <section className="sec bg-iv">
          <div className="wrap" style={{ maxWidth: 980 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%,400px),1fr))", gap: 48, alignItems: "start" }}>
              <div>
                <p className="lbl">{REVIEW_NAME}</p>
                <div className="rule" />
                <h1 className="cg" style={{ fontSize: "clamp(2.2rem,5vw,3.4rem)", fontWeight: 500, color: "var(--sl)", lineHeight: 1.15, marginBottom: 18 }}>{REVIEW_HEADLINE}</h1>
                <p style={{ fontSize: "1rem", color: "var(--sl2)", lineHeight: 1.9, marginBottom: 18 }}>{REVIEW_INTRO}</p>
                <p style={{ fontSize: ".9rem", color: "var(--sl2)", lineHeight: 1.85 }}>
                  With Dr Tosin Taiwo, a practising UK GP. Services run through ThanksDoc&apos;s CQC-registered framework.
                </p>
              </div>
              <div>
                <div className="card-fo">
                  <p className="cg" style={{ fontSize: "3rem", fontWeight: 500, color: "var(--go)", lineHeight: 1 }}>{rate}</p>
                  <p style={{ fontSize: ".9rem", color: "rgba(246,241,232,.8)", lineHeight: 1.8, margin: "12px 0 20px" }}>
                    Includes your written Personal Health Blueprint. Called Discovery Core on our booking page. UK adults aged 18 and over.
                  </p>
                  <a href={BOOK_HREF} className="btn btn-go btn-full" target="_blank" rel="noopener noreferrer">Book your review →</a>
                </div>
                <p style={{ fontSize: ".9rem", color: "var(--sl2)", lineHeight: 1.8, marginTop: 18 }}>
                  Complete our free two-minute questionnaire first and the review is £97. You are given the code QUIZRATE at the end, to enter at the payment step.{" "}
                  <Link href="/metabolic-quiz" style={{ color: "var(--fo)", fontWeight: 600, textDecoration: "underline" }}>Take the questionnaire</Link>
                </p>
              </div>
            </div>
          </div>
        </section>

        <ReviewPillars />
        <ReviewBlueprint />
        <ReviewUses />
        <ReviewSteps />
        <ReviewInclusions rate={rate} />
        <ReviewDoctor />
        <ReviewQuestions faqs={reviewFaqs("Randox does not have a clinic in every county, so you may need to travel.")} />

        <section className="sec bg-fo">
          <div className="wrap" style={{ maxWidth: 720, textAlign: "center" }}>
            <h2 className="cg" style={{ fontSize: "clamp(1.8rem,4vw,2.6rem)", fontWeight: 500, color: "var(--iv)", lineHeight: 1.25, marginBottom: 24 }}>Book your review for {rate}</h2>
            <a href={BOOK_HREF} className="btn btn-go" target="_blank" rel="noopener noreferrer">Book your review →</a>
          </div>
        </section>
        <SafetyNotice />
      </main>
      <Footer />
    </>
  );
}
