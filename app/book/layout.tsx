import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description: "Book a private GP consultation with Veridian Clinic. Personal Health Review, metabolic blood test panels, and 12-week programmes available. No referral needed.",
  alternates: { canonical: "https://veridianclinic.com/book" },
  openGraph: { type: "website", locale: "en_GB", siteName: "Veridian Clinic", url: "https://veridianclinic.com/book", title: "Book a Consultation | Veridian Clinic", description: "Book a private GP consultation with Veridian Clinic. Personal Health Review, metabolic blood test panels, and 12-week programmes available. No referral needed.", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Veridian Clinic" }] },
  robots: { index: true, follow: true },
};

export default function BookLayout({ children }: { children: React.ReactNode }) {
  return children;
}
