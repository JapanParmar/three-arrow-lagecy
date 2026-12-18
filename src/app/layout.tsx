import type { Metadata, Viewport } from "next";
import { Figtree, Lora } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LiveStockMarquee } from "@/components/LiveStockMarquee";
import { ScrollProgressBar } from "@/components/MotionPrimitives";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { siteConfig } from "@/config/siteConfig";
import { buildFinancialServiceOrgJsonLd } from "@/lib/seo";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fff3e7",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.urls.siteUrl),
  title: {
    default: "Three Arrows Legacy | Building Wealth. Creating Legacies.",
    template: "%s | Three Arrows Legacy",
  },
  description:
    "Three Arrows Legacy — Nuvama Wealth – Franchise Partner. Trusted investment solutions, equity & stock trading, mutual funds, IPOs, PMS, AIFs, bonds, and long-term wealth management.",
  keywords: [
    "Three Arrows Legacy",
    "Nuvama Wealth Franchise Partner",
    "Wealth Management India",
    "Demat Account",
    "Equity Trading",
    "Mutual Funds and SIPs",
    "IPO Centre",
    "PMS",
    "AIF",
    "Corporate Fixed Deposits",
    "Financial Planning",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Three Arrows Legacy | Building Wealth. Creating Legacies.",
    description:
      "Trusted financial services partner providing investment solutions, wealth management, and financial planning in association with Nuvama Wealth.",
    type: "website",
    locale: "en_IN",
    url: siteConfig.urls.siteUrl,
    siteName: "Three Arrows Legacy",
    images: [
      {
        url: "/images/three-arrows-logo.png",
        width: 512,
        height: 512,
        alt: "Three Arrows Legacy — Nuvama Wealth Franchise Partner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Three Arrows Legacy | Building Wealth. Creating Legacies.",
    description:
      "Trusted investment solutions, Demat onboarding, IPOs, mutual funds, and wealth management in association with Nuvama Wealth.",
    images: ["/images/three-arrows-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = buildFinancialServiceOrgJsonLd();

  return (
    <html lang="en" className={`${figtree.variable} ${lora.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#fff3e7] text-[#030302] antialiased selection:bg-[#fde99b] selection:text-[#030302]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <SmoothScrollProvider>
          <ScrollProgressBar />
          <LiveStockMarquee />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-12 focus:left-3 focus:z-[400] rounded-full bg-[#030302] text-[#ffffff] px-5 py-2.5 text-sm font-medium shadow-[var(--shadow-md)]"
          >
            Skip to main content
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
