import type { Metadata } from "next";
import { Figtree, Lora } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LiveStockMarquee } from "@/components/LiveStockMarquee";
import { ScrollProgressBar } from "@/components/MotionPrimitives";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { PreloaderCurtain } from "@/components/motion/PreloaderCurtain";
import { siteConfig } from "@/config/siteConfig";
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
    <html lang="en" className={`${figtree.variable} ${lora.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#fff3e7] text-[#030302] antialiased selection:bg-[#fde99b] selection:text-[#030302]">
        <SmoothScrollProvider>
          <PreloaderCurtain />
          <CustomCursor />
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
