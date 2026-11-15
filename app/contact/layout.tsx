import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Veridian Clinic",
  description: "Get in touch with Veridian Clinic. Ask a question about our blood test panels, private GP services, or how to get started. Based in the UK, serving patients nationally.",
  alternates: { canonical: "https://veridianclinic.com/contact" },
  openGraph: { type: "website", locale: "en_GB", siteName: "Veridian Clinic", url: "https://veridianclinic.com/contact", title: "Contact Veridian Clinic | Veridian Clinic", description: "Get in touch with Veridian Clinic. Ask a question about our blood test panels, private GP services, or how to get started. Based in the UK, serving patients nationally.", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Veridian Clinic" }] },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
