import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` :
    "https://claudio-portfolio-ten.vercel.app"
  ),
  title: {
    default: "Claudio Mondillo – Senior Integration & AI Engineer",
    template: "%s | Claudio Mondillo",
  },
  description:
    "Senior Integration & AI Engineer aus Zürich. Skalierbare Cloud-Lösungen, Enterprise-Integrationen und KI-Automatisierungen.",
  keywords: [
    "Enterprise Integration",
    "Azure Integration Services",
    "BizTalk",
    "Solution Architect",
    "AI Engineer",
    "Blockchain",
    "Zürich",
    "Schweiz",
  ],
  authors: [{ name: "Claudio Mondillo" }],
  creator: "Claudio Mondillo",
  openGraph: {
    type: "website",
    locale: "de_CH",
    alternateLocale: "en_US",
    siteName: "Claudio Mondillo",
    title: "Claudio Mondillo – Senior Integration & AI Engineer",
    description:
      "Skalierbare Cloud-Lösungen, Enterprise-Integrationen und KI-Automatisierungen.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Claudio Mondillo – Senior Integration & AI Engineer",
    description: "Enterprise Integration · Azure · AI · Blockchain",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="de"
      className={`${GeistSans.variable} ${GeistMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="bg-background text-zinc-100 antialiased">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
