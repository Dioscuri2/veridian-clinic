"use client";
import { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FONTS, CSS } from "@/components/globalStyles";
import TurnstileWidget from "@/components/TurnstileWidget";
import { formatPrice, getPanel } from "@/data/panels";
import { PartnerBookButton } from "@/components/PartnerTracking";
import { ReviewBookButton } from "@/components/SiteTracking";
import { partnerBookUrl, toPartnerMedium, visiblePartner } from "@/data/partners";
import { areasToDiscuss } from "@/lib/partnerQuiz";

/** Quiz result from sessionStorage (or a legacy query string, which is then stripped from the URL). */
function useQuizResultParams(): URLSearchParams | null {
  const [qs, setQs] = useState<string | null>(null);
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search);
    const redirect = fromUrl.get("redirect");
    fromUrl.delete("redirect");
    const legacy = fromUrl.toString();
    if (legacy) {
      sessionStorage.setItem("vc_quiz_result", legacy);
      window.history.replaceState(null, "", window.location.pathname + (redirect ? `?redirect=${redirect}` : ""));
    }
    setQs(legacy || sessionStorage.getItem("vc_quiz_result") || "");
  }, []);
  return qs === null ? null : new URLSearchParams(qs);
}

function ResultContent() {
  const stored = useQuizResultParams();
  const params = stored ?? new URLSearchParams();
  const mAge = Number(params.get("mAge") || 0);
  const chrono = Number(params.get("chrono") || 0);
  const delta = Number(params.get("delta") || 0);
  const bandKey = params.get("band") || "drifting";
  const weakest = params.get("weakest") || "sleep";
  const partner = visiblePartner(params.get("partner"));
  const partnerMedium = toPartnerMedium(params.get("m"));

  const fw = params.get("fw") ?? "0";
  const fe = params.get("fe") ?? "0";
  const fs = params.get("fs") ?? "0";
  const fst = params.get("fst") ?? "0";
  const fa = params.get("fa") ?? "0";
  const fd = params.get("fd") ?? "0";
  const fg = params.get("fg") ?? "0";

  const [submitted, setSubmitted] = useState(false);
  const [gEmail, setGEmail] = useState("");
  const [gName, setGName] = useState("");
  const [gLoading, setGLoading] = useState(false);
  const [gError, setGError] = useState("");
  const [gTurnstileToken, setGTurnstileToken] = useState("");
  const [gConsent, setGConsent] = useState(false);
  const [gMarketing, setGMarketing] = useState(false);
  const siteKeySet = !!process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (sessionStorage.getItem("vc_quiz_gate") === "1") setSubmitted(true);
  }, []);

  async function handleGateSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!gEmail.trim()) { setGError("Please enter your email address."); return; }
    if (!gConsent) { setGError("Please tick the box so we can store your answers and email your result."); return; }
    setGLoading(true);
    setGError("");
    try {
      const res = await fetch("/api/quiz-lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: gEmail.trim(), firstName: gName.trim(), mAge, chrono, band: bandKey, delta, weakest, fw: Number(fw), fe: Number(fe), fs: Number(fs), fst: Number(fst), fa: Number(fa), fd: Number(fd), fg: Number(fg), consent: gConsent, marketing: gMarketing, partner: partner?.slug, turnstileToken: gTurnstileToken }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setGError((data as any).error || "Something went wrong. Please try again.");
        setGLoading(false);
        return;
      }
      sessionStorage.setItem("vc_quiz_gate", "1");
      setSubmitted(true);
    } catch {
      setGError("Something went wrong. Please try again.");
      setGLoading(false);
    }
  }

  if (!submitted) {
    return (
      <>
        <style>{FONTS + CSS}</style>
        <Navigation />
        <main style={{ paddingTop: "var(--nav-h)" }}>
          <section
            className="sec bg-iv"
            style={{ minHeight: "calc(100svh - var(--nav-h))", display: "flex", alignItems: "center" }}
          >
            <div className="wrap" style={{ maxWidth: 540 }}>
              <div className="text-center a1" style={{ marginBottom: 36 }}>
                <p className="lbl">Questionnaire</p>
                <div className="rule rule-c" />
                <h1
                  className="cg a2"
                  style={{ fontSize: "clamp(1.9rem,4vw,2.8rem)", fontWeight: 500, color: "var(--sl)", lineHeight: 1.2, marginBottom: 14 }}
                >
                  Your result is ready.
                </h1>
                <p className="a3" style={{ fontSize: ".97rem", color: "var(--sl2)", lineHeight: 1.9 }}>
                  Enter your email to see the areas worth talking through, and to have them sent to you.
                </p>
              </div>
              <form onSubmit={handleGateSubmit} className="a4" style={{ display: "grid", gap: 14 }}>
                <input
                  type="text"
                  placeholder="First name (optional)"
                  value={gName}
                  onChange={(e) => setGName(e.target.value)}
                  className="form-field"
                  disabled={gLoading}
                />
                <input
                  type="email"
                  placeholder="Email address"
                  value={gEmail}
                  onChange={(e) => setGEmail(e.target.value)}
                  className="form-field"
                  required
                  disabled={gLoading}
                  autoFocus
                />
                <label style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: ".8rem", color: "var(--sl3)", lineHeight: 1.7, cursor: "pointer", textAlign: "left" }}>
                  <input type="checkbox" checked={gConsent} onChange={(e) => setGConsent(e.target.checked)} disabled={gLoading} style={{ marginTop: 3, minWidth: 18, minHeight: 18, flexShrink: 0 }} />
                  <span>I agree to Veridian Clinic storing my questionnaire answers and result, which are health information, and emailing my result to me. See our <a href="/privacy" style={{ textDecoration: "underline" }}>privacy policy</a>.</span>
                </label>
                {/* The follow-up emails promote the public quiz rate, so partner visitors are not offered them */}
                {!partner && <label style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: ".8rem", color: "var(--sl3)", lineHeight: 1.7, cursor: "pointer", textAlign: "left" }}>
                  <input type="checkbox" checked={gMarketing} onChange={(e) => setGMarketing(e.target.checked)} disabled={gLoading} style={{ marginTop: 3, minWidth: 18, minHeight: 18, flexShrink: 0 }} />
                  <span>Optional: send me four follow-up emails over the next fortnight with metabolic health guidance and offers. These emails refer to my result, so my result is kept with our email provider. Unsubscribe at any time.</span>
                </label>}
                {gError && (
                  <p style={{ fontSize: ".85rem", color: "var(--red)", margin: 0 }}>{gError}</p>
                )}
                <TurnstileWidget
                  onVerify={setGTurnstileToken}
                  onExpire={() => setGTurnstileToken("")}
                  onError={() => setGTurnstileToken("")}
                  theme="light"
                />
                <button
                  type="submit"
                  className="btn btn-fo"
                  disabled={gLoading || (siteKeySet && !gTurnstileToken)}
                  style={{ width: "100%", padding: "15px 32px", opacity: (siteKeySet && !gTurnstileToken) ? 0.55 : 1 }}
                >
                  {gLoading ? "Loading…" : "See my areas →"}
                </button>
                <p style={{ fontSize: ".75rem", color: "var(--sl3)", textAlign: "center", lineHeight: 1.7 }}>
                  {partner ? "We will email your result once. No follow-up emails." : "No spam. Follow-up emails only if you tick the second box."}
                </p>
              </form>
            </div>
          </section>
        </main>
        <Footer />
      </>
    );
  }

  const areas = areasToDiscuss({ waist: Number(fw), energy: Number(fe), sleep: Number(fs), stress: Number(fst), activity: Number(fa), diet: Number(fd), gut: Number(fg) });
  return (
    <>
      <style>{FONTS + CSS}</style>
      <Navigation />
      <main style={{ paddingTop: "var(--nav-h)" }}>
        <section className="sec bg-iv">
          <div className="wrap" style={{ maxWidth: 720 }}>
            <h1 className="cg" style={{ fontSize: "clamp(1.9rem,4vw,2.8rem)", fontWeight: 500, color: "var(--sl)", lineHeight: 1.2, marginBottom: 16 }}>
              {areas.length ? "Areas worth talking through" : "Nothing stood out in your answers"}
            </h1>
            <p style={{ fontSize: ".97rem", color: "var(--sl2)", lineHeight: 1.9, marginBottom: 28 }}>
              {areas.length
                ? "These come from your own answers. They are a starting point for a conversation, not a diagnosis or a measure of risk."
                : "Your answers did not point to a particular area. A short questionnaire cannot rule anything out, so speak to your GP if something is bothering you."}
            </p>
            {areas.map((a) => (
              <div key={a.key} style={{ borderTop: "1px solid rgba(0,0,0,.1)", padding: "20px 0" }}>
                <h2 className="cg" style={{ fontSize: "1.35rem", fontWeight: 500, color: "var(--sl)", marginBottom: 6 }}>{a.title}</h2>
                <p style={{ fontSize: ".94rem", color: "var(--sl2)", lineHeight: 1.85 }}>{a.body}</p>
              </div>
            ))}
            {partner ? (
              <div style={{ padding: "26px 28px", background: "var(--fo)", marginTop: 20 }}>
                <p style={{ fontSize: "1.05rem", color: "rgba(246,241,232,.95)", lineHeight: 1.4, fontWeight: 500, marginBottom: 8 }}>
                  Talk it through with a GP for £{partner.ratePence / 100}
                </p>
                <p style={{ fontSize: ".92rem", color: "rgba(246,241,232,.8)", lineHeight: 1.85, marginBottom: 20 }}>
                  A 30-minute video review for {partner.clubName} members, with written recommendations within 24 hours. You can also take these points to your usual GP.
                </p>
                <PartnerBookButton partner={partner.slug} medium={partnerMedium} href={partnerBookUrl(partner, partnerMedium)} full />
              </div>
            ) : (
              <div style={{ padding: "26px 28px", background: "var(--fo)", marginTop: 20 }}>
                <p style={{ fontSize: "1.05rem", color: "rgba(246,241,232,.95)", lineHeight: 1.4, fontWeight: 500, marginBottom: 8 }}>
                  Talk it through with a GP for £97
                </p>
                <p style={{ fontSize: ".92rem", color: "rgba(246,241,232,.8)", lineHeight: 1.85, marginBottom: 16 }}>
                  The Personal Health Review is a 30-minute video consultation with a written Personal Health Blueprint and 90-day plan. The standard price is {formatPrice(getPanel("metabolic-discovery")!)}. Because you have completed the questionnaire, it is £97 when you enter this code at the payment step.
                </p>
                <p className="cg" style={{ fontSize: "1.6rem", fontWeight: 600, color: "var(--go)", letterSpacing: ".12em", marginBottom: 16 }}>QUIZRATE</p>
                <ReviewBookButton from="questionnaire" full />
                <p style={{ fontSize: ".86rem", color: "rgba(246,241,232,.8)", lineHeight: 1.8, marginTop: 16 }}>
                  There is no obligation. You can also take these points to your usual GP, or <Link href="/discovery-call" style={{ color: "var(--go)", textDecoration: "underline" }}>read what the review includes</Link>.
                </p>
              </div>
            )}
            <p style={{ fontSize: ".86rem", color: "var(--sl2)", lineHeight: 1.8, marginTop: 24 }}>
              Call 999 if you have chest pain, breathlessness at rest, sudden face or arm weakness, or slurred speech. If you need help today and it is not an emergency, contact your GP surgery or NHS 111.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={null}>
      <ResultContent />
    </Suspense>
  );
}
