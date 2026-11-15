import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Weight Loss Eligibility Quiz | Veridian Clinic" },
  description: "Check whether you are a suitable candidate for a private medical weight loss consultation at Veridian Clinic. Takes 2 minutes.",
  alternates: { canonical: "https://veridianclinic.com/quiz" },
  openGraph: { type: "website", locale: "en_GB", siteName: "Veridian Clinic", url: "https://veridianclinic.com/quiz", title: "Weight Loss Eligibility Quiz | Veridian Clinic", description: "Check whether you are a suitable candidate for a private medical weight loss consultation at Veridian Clinic. Takes 2 minutes.", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Veridian Clinic" }] },
  robots: { index: true, follow: true },
};

export default function QuizLayout({ children }: { children: React.ReactNode }) {
  return children;
}
