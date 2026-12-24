import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import Footer from "@/components/Footer";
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

const pillars = [
  { title: "Heart health", body: "Your family history, cholesterol results, smoking history and blood pressure readings if you have them, and what they suggest about your cardiovascular risk." },
  { title: "Metabolic health", body: "Weight and waist changes, blood sugar history, diet and activity, and whether there are early signs worth checking." },
  { title: "Energy and recovery", body: "Sleep, tiredness, stress and how well you recover, including sleep tracker data if you already collect it." },
  { title: "Fitness and function", body: "Strength, stamina, balance and mobility, and what you want to keep doing in the years ahead, on and off the course." },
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
    { q: "Is this the same as a GP appointment?", a: "No. It is a planned review of your longer-term health, not an appointment for a new or urgent problem. It complements, rather than replaces, your NHS or regular GP care, and any changes to your established treatment stay with your GP and specialists. We are happy to share a summary with them if you wish." },
    { q: "Will I be asked to buy tests?", a: "You may not need any. If a test could change what you do next, the GP will explain why, what it costs and what else you could do, including asking your NHS GP or doing nothing for now. Veridian sells blood tests, so we want you to know that and to feel free to say no or go elsewhere." },
    { q: "If I choose a blood test, how is it done?", a: `Our comprehensive panels need a sample from a vein, taken by a trained professional at a Randox clinic. They cannot be done with a finger-prick kit at home. There is no Randox clinic in Suffolk at the moment, so you would need to travel. The test and the clinic's blood draw fee are both separate from this consultation, and you would see the full cost before deciding. If you book a Metabolic Baseline or Longevity Panel within 30 days of your review, the ${rate} you paid comes off its price. The blood draw fee is not reduced.` },
    { q: "What if I need to cancel?", a: "Bookings are handled by ThanksDoc and their terms apply. You can change your appointment with more than 48 hours' notice. With less than 48 hours' notice you are not entitled to a refund or exchange. If we have to cancel, you are refunded in full. Your statutory cancellation rights also apply and are set out in our terms of service." },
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
                <p className="lbl">Longevity and Metabolic Health Review</p>
                <div className="rule" />
                <h1 className="cg" style={{ fontSize: "clamp(2.2rem,5vw,3.4rem)", fontWeight: 500, color: "var(--sl)", lineHeight: 1.15, marginBottom: 18 }}>
                  Thirty minutes with a GP to plan for your long-term health.
                </h1>
                <p style={{ fontSize: "1rem", color: "var(--sl2)", lineHeight: 1.9, marginBottom: 18 }}>
                  A personal review by video, covering your heart, metabolism, energy and fitness. You finish with written recommendations that are yours to use, whether or not you do anything further with us.
                </p>
                <p style={{ fontSize: ".9rem", color: "var(--sl2)", lineHeight: 1.85 }}>
                  With Dr Tosin Taiwo, a practising UK GP. Services run through ThanksDoc&apos;s CQC-registered framework.
                </p>
              </div>

              <div className="card-fo">
                <p className="lbl" style={{ color: "var(--go2)", marginBottom: 12 }}>Member rate</p>
                <p className="cg" style={{ fontSize: "3rem", fontWeight: 500, color: "var(--go)", lineHeight: 1 }}>{rate}</p>
                <p style={{ fontSize: ".9rem", color: "rgba(246,241,232,.8)", lineHeight: 1.8, margin: "12px 0 20px" }}>
                  For {partner.clubName} members. Our standard price is {publicPrice}. One payment, no obligation to continue. Your {rate} comes off a Baseline or Longevity package booked within 30 days.
                </p>
                <PartnerBookButton partner={partner.slug} medium={medium} href={bookHref} full />
                <p style={{ fontSize: ".82rem", color: "rgba(246,241,232,.8)", lineHeight: 1.7, marginTop: 16 }}>
                  No code needed. UK adults aged 18 and over.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Four pillars */}
        <section className="sec bg-wh">
          <div className="wrap" style={{ maxWidth: 980 }}>
            <div className="sh text-center">
              <h2 className="sh-title">What we look at together</h2>
            </div>
            <div className="g2">
              {pillars.map((p) => (
                <div key={p.title} style={{ borderTop: "2px solid var(--go)", paddingTop: 18 }}>
                  <h3 className="cg" style={{ fontSize: "1.4rem", fontWeight: 500, color: "var(--sl)", marginBottom: 8 }}>{p.title}</h3>
                  <p style={{ fontSize: ".92rem", color: "var(--sl2)", lineHeight: 1.85 }}>{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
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

        {/* Inclusions and exclusions */}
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

        {/* Founder */}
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

        {/* Questions */}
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

        {/* Safety */}
        <section className="bg-iv" style={{ padding: "32px var(--pad)" }}>
          <p className="wrap" style={{ maxWidth: 860, fontSize: ".86rem", color: "var(--sl2)", lineHeight: 1.8 }}>
            <strong style={{ color: "var(--fo)" }}>This service is not for emergencies.</strong> Call 999 if you have chest pain, breathlessness at rest, sudden face or arm weakness, or slurred speech. If you need help today and it is not an emergency, contact your GP surgery or NHS 111.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
