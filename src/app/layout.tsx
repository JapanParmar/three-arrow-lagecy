import type { Metadata } from "next";
import { IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { siteConfig } from "@/config/siteConfig";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.urls.siteUrl),
  title: {
    default: "Three Arrow Legacy | Building Wealth. Creating Legacies.",
    template: "%s | Three Arrow Legacy",
  },
  description:
    "Three Arrow Legacy — Nuvama Wealth – Franchise Partner. Trusted investment solutions, equity & stock trading, mutual funds, IPOs, PMS, AIFs, bonds, and long-term wealth management.",
  keywords: [
    "Three Arrow Legacy",
    "Nuvama Wealth Franchise Partner",
    "Wealth Management",
    "Demat Account",
    "Equity Trading",
    "Mutual Funds",
    "IPO Centre",
    "PMS",
    "AIF",
    "Financial Planning",
  ],
  openGraph: {
    title: "Three Arrow Legacy | Building Wealth. Creating Legacies.",
    description:
      "Trusted financial services partner providing investment solutions, wealth management, and financial planning in association with Nuvama Wealth.",
    type: "website",
    siteName: "Three Arrow Legacy",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${ibmPlexMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#252B36] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[400] bg-[#0B1F3A] text-white px-4 py-2 text-sm font-mono"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
