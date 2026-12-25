import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Free Health Questionnaire | Veridian Clinic" },
  description: "Ten short questions about sleep, energy, activity and eating, from a private GP clinic. See the areas that may be worth talking through with a GP. Takes about two minutes.",
  alternates: { canonical: "https://veridianclinic.com/metabolic-quiz" },
  openGraph: { images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Veridian Clinic" }],
    title: "Free Health Questionnaire | Veridian Clinic",
    description: "Ten short questions from a private GP clinic. See the areas worth talking through with a GP.",
    url: "https://veridianclinic.com/metabolic-quiz",
    type: "website",
  },
};

export default function MetabolicQuizLayout({ children }: { children: React.ReactNode }) {
  return children;
}
