import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Private Weight Management Consultation UK | Veridian Clinic" },
  description: "A private consultation with a UK GP about your weight. Full medical history, verified measurements and an honest answer about what is appropriate for you.",
  alternates: { canonical: "https://veridianclinic.com/weight-loss" },
  openGraph: { images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Veridian Clinic" }],
    title: "Private Weight Management Consultation UK | Veridian Clinic",
    description: "A private consultation with a UK GP about your weight.",
    url: "https://veridianclinic.com/weight-loss",
    type: "website",
  },
};

export default function WeightLossLayout({ children }: { children: React.ReactNode }) {
  return children;
}
