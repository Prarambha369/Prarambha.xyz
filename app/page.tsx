import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "@/components/profile/profile.css";
import { HomeProfile } from "@/components/profile/HomeProfile";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

const description =
  "Prarambha Bashyal is an ecosystem founder and open-source builder from Butwal, Nepal. Founder of Butwal Hacks, GNOME Nepal maintainer, and founder of NextEra Development.";

export const metadata: Metadata = {
  title: { absolute: "Prarambha Bashyal — prarambha.xyz" },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Prarambha Bashyal — prarambha.xyz",
    description,
    url: "https://prarambha.xyz",
    siteName: "Prarambha.xyz",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prarambha Bashyal — prarambha.xyz",
    description,
  },
};

export default function HomePage() {
  return (
    <div className={`${inter.variable} ${sora.variable}`}>
      <HomeProfile />
    </div>
  );
}
