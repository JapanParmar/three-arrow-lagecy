import type { Metadata } from "next";
import { IpoCentreClient } from "@/components/IpoCentreClient";
import { resolveIpoFeed } from "@/lib/ipo-feed";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "IPO Centre — Open, Upcoming & Closed IPOs",
  description:
    "Track Open, Upcoming, and Recently Closed Mainboard & SME IPOs with price bands, issue sizes, dates, and UPI/ASBA application guidance via Three Arrows Legacy.",
  path: "/ipo-centre",
  keywords: ["Open IPOs India", "Upcoming IPOs", "SME IPO", "Mainboard IPO", "ASBA UPI IPO"],
});

export default async function IpoCentrePage() {
  const initialData = await resolveIpoFeed();
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "IPO Centre", path: "/ipo-centre" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <IpoCentreClient initialData={initialData} />
    </>
  );
}
