import type { Metadata } from "next";
import { ServicesPageClient } from "@/components/ServicesPageClient";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Financial Services & Wealth Capabilities",
  description:
    "Explore 18 investment, protection, fixed income, Demat, mutual fund, PMS, AIF, and legacy planning capabilities from Three Arrows Legacy in association with Nuvama Wealth.",
  path: "/services",
  keywords: [
    "Wealth Management Services India",
    "Equity Trading",
    "Mutual Funds SIP",
    "PMS AIF Advisory",
    "Corporate Fixed Deposits",
    "Physical to Demat Conversion",
  ],
});

export default function ServicesPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <ServicesPageClient />
    </>
  );
}
