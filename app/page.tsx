import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LeadCaptureForm from "@/components/LeadCaptureForm";
import MobileStickyCTA from "@/components/MobileStickyCTA";
import { ReviewDoctor, ReviewInclusions, ReviewPillars, ReviewQuestions, ReviewSteps, SafetyNotice, reviewFaqs } from "@/components/ReviewSections";
import { FONTS, CSS } from "@/components/globalStyles";
import { bookUrl, formatPrice, getPanel } from "@/data/panels";

const rate = formatPrice(getPanel("metabolic-discovery")!);

// Where a patient may go after the review. Everyday GP appointments (/gp-consultations)
// are marketed by direct link only and must not appear on this page.
const nextSteps = [
  { slug: "metabolic-baseline", name: "Metabolic Baseline", body: "A fuller blood test work-up covering blood sugar, insulin, cholesterol quality, inflammation, liver, kidney and thyroid, with a GP's written interpretation and action plan." },
  { slug: "longevity-panel", name: "Longevity Panel", body: "Our broadest set of blood tests, with more than 150 markers including hormones and the Omega-3 Index, and a GP-reviewed written interpretation." },
  { slug: "twelve-week-reset", name: "12-Week Metabolic Reset", body: "Twelve weeks of structured support: blood tests, continuous glucose monitoring, fortnightly check-ins and GP reviews." },
].map((s) => ({ ...s, panel: getPanel(s.slug)! }));

const testimonials = [
  { src:"/testimonials/story-1.mp4", poster:"/testimonials/story-1-poster.jpg", name:"Chris O.", age:"65", role:"Retired business owner" },
  { src:"/testimonials/story-2.mp4", poster:"/testimonials/story-2-poster.jpg", name:"K.O.", age:"54", role:"Business owner" },
];

const faqs = [
  ...reviewFaqs("Randox does not have a clinic in every county, so you may need to travel."),
  { q: "How soon can I be seen?", a: "The booking page shows the appointment times that are available now, including evenings." },
  { q:"Are your clinical services regulated?", a:"Yes. Registered clinical activities are delivered via ThanksDoc (thanksdoc.co.uk). Veridian Clinic delivers the longevity-focused health optimisation layer, and regulated medical care, including prescribing where indicated, is provided through that registered structure." },
  { q:"Do you offer medication for weight management or blood sugar control?", a:"Where it is clinically indicated, prescribing pathways may be available through ThanksDoc's registered clinical structure, never as an isolated shortcut and always as part of a structured programme. Any specific treatment is decided with the doctor in consultation, and a prescription is never guaranteed." },
  { q:"Which conditions, services and medications are not covered?", a:"In line with our regulatory framework through ThanksDoc, we do not provide emergency medical care, NHS referrals, or prescriptions for controlled medications including opioids, benzodiazepines, gabapentinoids, Z-drugs (Zopiclone, Zolpidem, Zaleplon), stimulants, or any Schedule 1-5 controlled substances under the Misuse of Drugs Act 1971. We do not cover pregnancy complications, major trauma, dental problems, patients located outside the UK during consultation, or conditions requiring immediate hospital care." },
  { q:"How do I make a complaint?", a:"As our regulated clinical services are delivered under the ThanksDoc umbrella, complaints regarding regulated medical care should be directed to ThanksDoc at complaints@thanksdoc.co.uk. For concerns about your experience with Veridian Clinic specifically, contact us at support@veridianclinic.com and we will address your concern promptly." },
];

function Stars({ n }: { n: number }) {
  return (
    <div style={{ display:"flex", gap:3, marginBottom:12 }}>
      {Array.from({ length: n }).map((_, i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 12 12">
          <path d="M6 1l1.2 2.9L10 4.4l-2 1.9.5 2.8L6 7.9l-2.5 1.2.5-2.8L2 4.4l2.8-.5Z" fill="#c8a84b"/>
        </svg>
      ))}
    </div>
  );
}

export default function HomePage() {
  const bookHref = bookUrl("discovery", "homepage");
  return (
    <>
      <style>{FONTS + CSS + `
        /* ── Hero split layout ── */
        .hero-split {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          min-height: min(100svh, 840px);
          max-height: 920px;
          padding-top: var(--nav-h);
        }
        .hero-text-col {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: clamp(48px,7vh,88px) clamp(32px,6vw,80px);
          background: var(--iv);
          order: 1;
        }
        .hero-img-col {
          position: relative;
          overflow: hidden;
          background: #e8e4dc;
          order: 2;
        }
        .hero-img-col img {
          position: absolute;
          top: -50px;
          left: 0;
          right: 0;
          bottom: 0;
          width: 100%;
          height: calc(100% + 50px);
          object-fit: cover;
          object-position: center top;
          display: block;
        }
        @media(max-width:900px) {
          .hero-split {
            grid-template-columns: 1fr;
            min-height: auto;
            max-height: none;
          }
          .hero-text-col {
            padding: 32px 20px 40px;
            order: 1;
          }
          .hero-img-col {
            height: 500px;
            order: 2;
          }
          .hero-img-col img {
            top: 0;
            height: 100%;
            object-position: center top;
          }
        }
        @media(max-width:480px) {
          .hero-text-col {
            padding: 28px 16px 36px;
          }
          .hero-img-col {
            height: 420px;
          }
        }
      `}</style>
      <Navigation />
      <main>
        {/* Hero */}
        <section className="hero-split">
          <div className="hero-text-col">
            <p className="lbl">Longevity and Metabolic Health Review</p>
            <div className="rule" />
            <h1 className="cg" style={{ fontSize: "clamp(2.3rem,4.6vw,3.8rem)", fontWeight: 500, color: "var(--sl)", lineHeight: 1.12, marginBottom: 20 }}>
              Thirty minutes with a GP to plan for your long-term health.
            </h1>
            <p style={{ fontSize: "1rem", color: "var(--sl2)", lineHeight: 1.85, marginBottom: 24, maxWidth: 560 }}>
              A personal review by video, covering your heart, metabolism, energy and fitness. You finish with written recommendations that are yours to use, whether or not you do anything further with us.
            </p>
            <div className="card-fo" style={{ maxWidth: 560, padding: "24px 26px" }}>
              <p className="cg" style={{ fontSize: "2.6rem", fontWeight: 500, color: "var(--go)", lineHeight: 1 }}>{rate}</p>
              <p style={{ fontSize: ".9rem", color: "rgba(246,241,232,.8)", lineHeight: 1.7, margin: "8px 0 16px" }}>
                One payment, with nothing further to buy. Called Discovery Core on our booking page. UK adults aged 18 and over.
              </p>
              <Link href={bookHref} className="btn btn-go btn-full">Book your review →</Link>
            </div>
            <p style={{ fontSize: ".86rem", color: "var(--sl2)", lineHeight: 1.8, marginTop: 18, maxWidth: 560 }}>
              With Dr Tosin Taiwo, a practising UK GP. Services run through ThanksDoc&apos;s CQC-registered framework.
            </p>
          </div>
          <div className="hero-img-col">
            <img src="/dr-tosin.jpg" alt="Dr Tosin Taiwo, GP and founder of Veridian Clinic" />
          </div>
        </section>

        <ReviewPillars />
        <ReviewSteps />
        <ReviewInclusions rate={rate} />
        <ReviewDoctor />

        {/* Video testimonials */}
        <section id="testimonials" className="sec bg-fo">
          <style>{`
            .vt-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:20px; align-items:start; max-width:760px; margin:0 auto; }
            .vt-card { background:rgba(255,255,255,.04); border:1px solid rgba(200,168,75,.18); overflow:hidden; }
            .vt-card video { width:100%; height:auto; max-height:620px; display:block; background:#000; }
            @media (max-width:820px){ .vt-grid{ grid-template-columns:1fr 1fr; } }
            @media (max-width:520px){ .vt-grid{ grid-template-columns:1fr; } }
          `}</style>
          <div className="wrap" style={{ maxWidth: 1000 }}>
            <div className="sh text-center" style={{ marginBottom: 36 }}>
              <p className="lbl" style={{ color:"var(--go)" }}>Real Stories</p>
              <div className="rule rule-c"/>
              <h2 className="cg sh-title" style={{ color:"var(--iv)" }}>Hear from people we&rsquo;ve helped</h2>
              <p className="sh-body" style={{ color:"rgba(246,241,232,.7)", maxWidth:600, margin:"0 auto" }}>
                Two people describe their experience of Veridian in their own words.
              </p>
            </div>
            <div className="vt-grid">
              {testimonials.map((t,i) => (
                <div key={i} className="vt-card">
                  <video controls preload="metadata" playsInline poster={t.poster}>
                    <source src={t.src} type="video/mp4" />
                  </video>
                  <div style={{ padding:"16px 18px" }}>
                    <Stars n={5}/>
                    <p style={{ fontSize:".9rem", fontWeight:600, color:"var(--iv)", marginTop:8 }}>{t.name}, {t.age}</p>
                    <p style={{ fontSize:".76rem", color:"var(--go2)" }}>{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
            <p style={{ fontSize:".72rem", color:"rgba(246,241,232,.4)", textAlign:"center", marginTop:24, lineHeight:1.7 }}>
              Shared with written patient consent. Individual outcomes vary.
            </p>
          </div>
        </section>

        {/* After the review */}
        <section id="assessments" className="sec bg-iv">
          <div className="wrap" style={{ maxWidth: 980 }}>
            <div className="sh text-center">
              <h2 className="sh-title">If you need to look further</h2>
              <p className="sh-body" style={{ fontSize: "1rem", maxWidth: 640 }}>
                You may not need any of these. If tests or longer support could change what you do next, the GP will explain which option fits, and you decide.
              </p>
            </div>
            <div style={{ borderTop: "1px solid rgba(0,0,0,.12)" }}>
              {nextSteps.map((s) => (
                <Link key={s.slug} href={s.panel.landingPage ?? "/assessments"} style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: "6px 32px", padding: "24px 0", borderBottom: "1px solid rgba(0,0,0,.12)", textDecoration: "none" }}>
                  <span style={{ flex: "1 1 320px", maxWidth: 680 }}>
                    <strong className="cg" style={{ display: "block", fontSize: "1.4rem", fontWeight: 500, color: "var(--sl)", marginBottom: 4 }}>{s.name}</strong>
                    <span style={{ display: "block", fontSize: ".92rem", color: "var(--sl2)", lineHeight: 1.8 }}>{s.body}</span>
                  </span>
                  <span style={{ fontSize: "1rem", fontWeight: 600, color: "var(--fo)", whiteSpace: "nowrap" }}>{formatPrice(s.panel)} →</span>
                </Link>
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: 28 }}>
              <Link href="/assessments" className="btn btn-ol">Compare all assessments →</Link>
            </div>
          </div>
        </section>

        {/* Free quizzes */}
        <section id="scorecard" className="sec bg-wh">
          <div className="wrap">
            <div style={{
              background: "linear-gradient(135deg, #0d1f1a 0%, #13212e 100%)",
              padding: "clamp(28px,5vw,44px) clamp(24px,6vw,80px)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
            }}>
              <div>
                <p className="lbl" style={{ color: "var(--go2)", marginBottom: 6 }}>Two free quizzes · No account needed</p>
                <h2 className="cg" style={{ fontSize: "clamp(1.5rem,3.5vw,2.4rem)", fontWeight: 500, color: "var(--iv)", lineHeight: 1.15, margin: 0 }}>
                  Check your metabolic age, or see if your symptoms fit perimenopause
                </h2>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, maxWidth: "100%" }}>
                <Link href="/metabolic-quiz" className="btn btn-go" style={{ whiteSpace: "nowrap" }}>
                  Metabolic age quiz →
                </Link>
                <Link href="/perimenopause-quiz" className="btn btn-ol-lt" style={{ whiteSpace: "nowrap" }}>
                  Perimenopause quiz →
                </Link>
              </div>
            </div>
          </div>
        </section>

        <ReviewQuestions faqs={faqs} />

        {/* Newsletter */}
        <section id="newsletter" className="sec bg-iv">
          <div className="wrap" style={{ maxWidth: 900 }}>
            <div style={{ background: "linear-gradient(135deg, rgba(13,40,24,1) 0%, rgba(19,31,46,1) 100%)", padding: "clamp(28px,6vw,52px)", display: "grid", gap: 24, border: "1px solid rgba(0,0,0,.08)" }}>
              <div>
                <p className="lbl" style={{ color: "var(--go2)", marginBottom: 12 }}>Veridian Intelligence</p>
                <h2 className="cg" style={{ fontSize: "clamp(1.7rem,3.8vw,2.7rem)", fontWeight: 500, color: "var(--iv)", lineHeight: 1.2, marginBottom: 10 }}>Longevity science, translated.</h2>
                <p style={{ fontSize: ".95rem", color: "rgba(246,241,232,.65)", lineHeight: 1.9, maxWidth: 580 }}>Weekly metabolic health insight and practical next steps from Veridian Clinic.</p>
              </div>
              <LeadCaptureForm source="homepage-newsletter" title="Join the newsletter" subtitle="Weekly metabolic health insight, longevity thinking, and practical next steps from Veridian Clinic." ctaLabel="Join the Newsletter →" buttonClassName="btn btn-go btn-full" compact />
            </div>
          </div>
        </section>

        {/* Closing */}
        <section className="sec bg-fo">
          <div className="wrap" style={{ maxWidth: 720, textAlign: "center" }}>
            <h2 className="cg" style={{ fontSize: "clamp(1.8rem,4vw,2.6rem)", fontWeight: 500, color: "var(--iv)", lineHeight: 1.25, marginBottom: 24 }}>
              Book your review for {rate}
            </h2>
            <Link href={bookHref} className="btn btn-go">Book your review →</Link>
          </div>
        </section>

        <SafetyNotice />
      </main>
      <Footer />
      <MobileStickyCTA />
    </>
  );
}
