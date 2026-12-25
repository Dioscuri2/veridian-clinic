import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import Footer from "@/components/Footer";
import { REVIEW_HEADLINE, REVIEW_INTRO, REVIEW_NAME, ReviewBlueprint, ReviewDoctor, ReviewInclusions, ReviewPillars, ReviewQuestions, ReviewSteps, ReviewUses, SafetyNotice, reviewFaqs } from "@/components/ReviewSections";
import { FONTS, CSS } from "@/components/globalStyles";
import { PartnerBookButton, PartnerView } from "@/components/PartnerTracking";
import { formatPrice, getPanel } from "@/data/panels";
import { partnerBookUrl, toPartnerMedium, visiblePartner } from "@/data/partners";

// Unlisted: reached from the club's own newsletter, posters and talks.
export const metadata: Metadata = {
  title: { absolute: "Flempton Golf Club members | Veridian Clinic" },
  description: "A 30-minute video health review with a practising UK GP, at a member rate for Flempton Golf Club.",
  robots: { index: false, follow: false },
};

export default async function FlemptonPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const partner = visiblePartner("flempton");
  if (!partner) {
    // Not approved yet. Keep the campaign tags so a printed code still works.
    const query = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) if (typeof v === "string") query.set(k, v);
    redirect(`/discovery-call${query.size ? `?${query}` : ""}`);
  }

  const medium = toPartnerMedium(params.utm_medium);
  const rate = `£${partner.ratePence / 100}`;
  const publicPrice = formatPrice(getPanel("metabolic-discovery")!);
  const bookHref = partnerBookUrl(partner, medium);

  const faqs = [
    { q: "How do I get the member rate?", a: `Book from this page and you pay ${rate}. There is no code to enter. The rate is for members of ${partner.clubName}, and our standard price is ${publicPrice}.` },
    ...reviewFaqs("There is no Randox clinic in Suffolk at the moment, so you would need to travel."),
    { q: `Does my ${rate} count towards a blood test?`, a: `Yes. If you book Veridian Complete or Veridian Longevity Plus within 30 days of your review, the ${rate} you paid comes off its price. The clinic's blood draw fee is not reduced.` },
    { q: "Will the club see anything about my health?", a: "No. The club is not told who books, and nothing you tell us is shared with it." },
  ];

  return (
    <>
      <style>{FONTS + CSS}</style>
      <PartnerView partner={partner.slug} medium={medium} />

      {/* Logo only: the main menu's booking links carry the public price. */}
      <header className="nav nav-scroll">
        <div className="nav-inner">
          <Link href="/" className="logo-mark" aria-label="Veridian Clinic home">
            <svg viewBox="0 0 40 40" fill="none" width="38" height="38" aria-hidden="true">
              <circle cx="14" cy="20" r="12" stroke="var(--fo)" strokeWidth="3.2" fill="none" />
              <circle cx="26" cy="20" r="12" stroke="var(--go)" strokeWidth="3.2" fill="none" />
            </svg>
            <div>
              <p className="logo-text-main">VERIDIAN</p>
              <p className="logo-text-sub">Clinic</p>
            </div>
          </Link>
          <p style={{ fontSize: ".78rem", color: "var(--sl2)", textAlign: "right", lineHeight: 1.4 }}>For {partner.clubName} members</p>
        </div>
      </header>

      <main style={{ paddingTop: "var(--nav-h)" }}>
        {/* Hero */}
        <section className="sec bg-iv">
          <div className="wrap" style={{ maxWidth: 980 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%,400px),1fr))", gap: 48, alignItems: "start" }}>
              <div>
                <p className="lbl">{REVIEW_NAME}</p>
                <div className="rule" />
                <h1 className="cg" style={{ fontSize: "clamp(2.2rem,5vw,3.4rem)", fontWeight: 500, color: "var(--sl)", lineHeight: 1.15, marginBottom: 18 }}>
                  {REVIEW_HEADLINE}
                </h1>
                <p style={{ fontSize: "1rem", color: "var(--sl2)", lineHeight: 1.9, marginBottom: 18 }}>
                  {REVIEW_INTRO}
                </p>
                <p style={{ fontSize: ".9rem", color: "var(--sl2)", lineHeight: 1.85 }}>
                  With Dr Tosin Taiwo, a practising UK GP. Services run through ThanksDoc&apos;s CQC-registered framework.
                </p>
              </div>

              <div className="card-fo">
                <p className="lbl" style={{ color: "var(--go2)", marginBottom: 12 }}>Member rate</p>
                <p className="cg" style={{ fontSize: "3rem", fontWeight: 500, color: "var(--go)", lineHeight: 1 }}>{rate}</p>
                <p style={{ fontSize: ".9rem", color: "rgba(246,241,232,.8)", lineHeight: 1.8, margin: "12px 0 20px" }}>
                  For {partner.clubName} members. Our standard price is {publicPrice}. Includes your written Personal Health Blueprint. One payment, no obligation to continue. Your {rate} comes off a Veridian Complete or Veridian Longevity Plus package booked within 30 days.
                </p>
                <PartnerBookButton partner={partner.slug} medium={medium} href={bookHref} full />
                <p style={{ fontSize: ".82rem", color: "rgba(246,241,232,.8)", lineHeight: 1.7, marginTop: 16 }}>
                  No code needed. UK adults aged 18 and over.
                </p>
              </div>
            </div>
          </div>
        </section>

        <ReviewInclusions rate={rate} />
        <ReviewBlueprint />
        <ReviewPillars />
        <ReviewUses />
        <ReviewSteps />
        <ReviewDoctor />
        <ReviewQuestions faqs={faqs} />
        {/* Closing */}
        <section className="sec bg-fo">
          <div className="wrap" style={{ maxWidth: 720, textAlign: "center" }}>
            <h2 className="cg" style={{ fontSize: "clamp(1.8rem,4vw,2.6rem)", fontWeight: 500, color: "var(--iv)", lineHeight: 1.25, marginBottom: 24 }}>
              Book your review for {rate}
            </h2>
            <PartnerBookButton partner={partner.slug} medium={medium} href={bookHref} />
            <p style={{ fontSize: ".92rem", color: "rgba(246,241,232,.8)", lineHeight: 1.85, marginTop: 28 }}>
              Not ready to book? Our free health and lifestyle questionnaire takes about two minutes, and you do not need to complete it to use your member rate.{" "}
              <Link href={`/metabolic-quiz?partner=${partner.slug}&m=${medium}`} style={{ color: "var(--go)", textDecoration: "underline" }}>Take the questionnaire</Link>
            </p>
          </div>
        </section>

        <SafetyNotice />
      </main>
      <Footer />
    </>
  );
}
