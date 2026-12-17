import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Prarambha Bashyal — Ecosystem Founder & OSS Builder" },
  description:
    "Founder of Butwal Hacks, GNOME Nepal maintainer, and open-source builder from Butwal, Nepal. 15 years old. Building the tech infrastructure that didn't exist in his city.",
  alternates: { canonical: "/visual-portfolio" },
  openGraph: {
    title: "Prarambha Bashyal",
    description: "Ecosystem Founder · Open-Source Builder · Butwal, Nepal",
    url: "https://prarambha.xyz/visual-portfolio",
    siteName: "Prarambha.xyz",
    locale: "en_US",
    type: "website",
    images: ["/opengraph-image"],
  },
};

export default function VisualPortfolioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
