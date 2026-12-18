import type { Metadata } from "next";
import { DownloadsPageClient } from "@/components/DownloadsPageClient";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Downloads & KYC Document Forms",
  description:
    "Access Demat & Trading account opening booklets, CKYC/KRA modification forms, SEBI nomination declarations, Investor Charter, and Risk Disclosure Documents.",
  path: "/downloads",
  keywords: ["Demat Account Forms", "CKYC Form", "SEBI Nomination Form", "Investor Charter PDF"],
});

export default function DownloadsPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Downloads", path: "/downloads" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <DownloadsPageClient />
    </>
  );
}
