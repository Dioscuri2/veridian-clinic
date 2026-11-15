import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "The Metabolic Reset Guide | Free GP-Written Download | Veridian Clinic" },
  description: "A 21-day, GP-written metabolic reset programme. Includes meal plan, fasting protocols, supplement guide, and a daily tracker. Designed for people with insulin resistance, low energy, and weight gain.",
  alternates: { canonical: "https://veridianclinic.com/metabolic-reset-guide" },
  openGraph: { images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Veridian Clinic" }],
    title: "The Metabolic Reset Guide | Free Download",
    description: "21-day GP-written metabolic reset. Meal plan, fasting guide, supplement stack, habit tracker.",
    url: "https://veridianclinic.com/metabolic-reset-guide",
    type: "website",
  },
};

export default function MetabolicResetGuideLayout({ children }: { children: React.ReactNode }) {
  return children;
}
