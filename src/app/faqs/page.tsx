import type { Metadata } from "next";
import { FaqsPageClient } from "@/components/FaqsPageClient";
import { listPublishedFaqs } from "@/db/repositories/faqs";
import { buildBreadcrumbJsonLd, buildFaqPageJsonLd, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Clear, verified answers on Demat & Trading account opening, KYC, DDPI, Mutual Funds & SIPs, IPO UPI/ASBA applications, PMS/AIF minimums, and SEBI regulatory safeguards.",
  path: "/faqs",
  keywords: ["Demat Account FAQs", "DDPI Explained", "IPO UPI ASBA FAQ", "PMS Minimum Investment"],
});

export default async function FaqsPage() {
  const faqs = await listPublishedFaqs();
  const faqJsonLd = buildFaqPageJsonLd(faqs);
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "FAQs", path: "/faqs" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <FaqsPageClient initialFaqs={faqs} />
    </>
  );
}
