import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ReadingProgress from "@/components/ReadingProgress";
import { FONTS, CSS } from "@/components/globalStyles";

type Cta = {
  href: string;
  label: string;
  variant?: "primary" | "secondary" | "tertiary";
};

type Props = {
  eyebrow?: string;
  title: string;
  intro: string;
  children: ReactNode;
  ctas?: Cta[];
  heroImage?: string;
  heroAlt?: string;
  /** ISO date, e.g. "2026-06-23". Rendered visibly under the intro. */
  datePublished?: string;
  /** ISO date. Shown as "Last reviewed" in the author block. */
  dateModified?: string;
};

const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });

export default function ClinicalArticleLayout({
  eyebrow = "Clinical Insights",
  title,
  intro,
  children,
  ctas = [],
  heroImage,
  heroAlt = "",
  datePublished,
  dateModified,
}: Props) {
  return (
    <>
      <style>{FONTS + CSS}</style>
      <Navigation />
      <ReadingProgress />
      <main style={{ paddingTop: "var(--nav-h)", background: "var(--iv)" }}>
        <section className="sec bg-iv">
          <div className="wrap" style={{ maxWidth: 860 }}>
            <p className="lbl">{eyebrow}</p>
            <div className="rule" />
            <h1 className="sh-title">{title}</h1>
            <p className="sh-body" style={{ margin: "16px 0 28px", maxWidth: 760 }}>
              {intro}
            </p>
            {datePublished && (
              <p style={{ fontSize: ".76rem", color: "var(--sl3)", margin: "-16px 0 24px", letterSpacing: ".03em" }}>
                Published {formatDate(datePublished)}
                {dateModified && dateModified !== datePublished && ` · Updated ${formatDate(dateModified)}`}
              </p>
            )}
            {heroImage && (
              <div style={{ position: "relative", width: "100%", aspectRatio: "16/9", marginBottom: 28, overflow: "hidden" }}>
                <Image
                  src={heroImage}
                  alt={heroAlt}
                  fill
                  priority
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 900px) 100vw, 860px"
                />
              </div>
            )}
            <article className="card" style={{ display: "grid", gap: 20 }}>
              {children}
              <div style={{ display: "flex", alignItems: "center", gap: 16, borderTop: "1px solid rgba(44,42,38,.08)", paddingTop: 18 }}>
                <Image
                  src="/dr-tosin.jpg"
                  alt="Dr Tosin Taiwo, GP"
                  width={56}
                  height={56}
                  style={{ borderRadius: "50%", objectFit: "cover", objectPosition: "top", flexShrink: 0 }}
                />
                <div style={{ lineHeight: 1.6 }}>
                  <p style={{ fontSize: ".88rem", fontWeight: 600, color: "var(--sl)", margin: 0 }}>
                    <Link href="/about" rel="author" style={{ color: "var(--sl)", textDecoration: "underline", textDecorationColor: "rgba(200,168,75,.7)", textUnderlineOffset: 3 }}>Dr Tosin Taiwo</Link> <span style={{ fontWeight: 400, color: "var(--sl2)" }}>MBBS MRCGP MRCS</span>
                  </p>
                  <p style={{ fontSize: ".76rem", color: "var(--sl3)", margin: 0 }}>
                    NHS GP Partner · Founder, Veridian Clinic
                    {dateModified && ` · Last reviewed ${formatDate(dateModified)}`}
                  </p>
                </div>
              </div>
              <div style={{ fontSize: ".78rem", color: "var(--sl3)", borderTop: "1px solid rgba(44,42,38,.08)", paddingTop: 14, lineHeight: 1.75 }}>
                <strong style={{ color: "var(--sl2)" }}>Medical disclaimer:</strong> This article is for informational purposes only and does not constitute medical advice or a clinical diagnosis. Always consult a qualified healthcare professional before making any changes to your health management. Registered clinical activities at Veridian Clinic are delivered via ThanksDoc (thanksdoc.co.uk).
              </div>
              {ctas.length > 0 && (
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 8 }}>
                  {ctas.map((cta) => (
                    <Link
                      key={cta.href + cta.label}
                      href={cta.href}
                      className={cta.variant === "secondary" ? "btn btn-ol" : cta.variant === "tertiary" ? "btn btn-fo" : "btn btn-go"}
                    >
                      {cta.label}
                    </Link>
                  ))}
                </div>
              )}
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
