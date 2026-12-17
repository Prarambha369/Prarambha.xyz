import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Open Source",
  description: "Open-source work and philosophy: GNOME Nepal maintainer and builder in public.",
  alternates: { canonical: "/visual-portfolio/oss" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
