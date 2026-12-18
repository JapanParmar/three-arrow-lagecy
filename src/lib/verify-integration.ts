import {
  buildBreadcrumbJsonLd,
  buildFaqPageJsonLd,
  buildFinancialServiceOrgJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "./seo";
import { validateAndNormalizeMobile } from "./phone";
import { financialServices } from "../data/services";
import { faqs } from "../data/faqs";

function assert(cond: boolean, msg: string) {
  if (!cond) throw new Error(`Assertion failed: ${msg}`);
}

function run() {
  // 1. Mobile phone validation & normalization
  const ind = validateAndNormalizeMobile("9876543210");
  assert(ind.valid && ind.normalized === "+919876543210", "Indian 10-digit mobile normalization");
  const indPrefix = validateAndNormalizeMobile("+91 98765-43210");
  assert(indPrefix.valid && indPrefix.normalized === "+919876543210", "Indian +91 normalization");
  const intl = validateAndNormalizeMobile("+14155552671");
  assert(intl.valid && intl.normalized === "+14155552671", "International E.164 support");
  assert(!validateAndNormalizeMobile("0000000000").valid, "Repeated zeros must fail");
  assert(!validateAndNormalizeMobile("12345").valid, "Short digits must fail");
  assert(!validateAndNormalizeMobile("abc9876543").valid, "Alpha chars must fail");

  // 2. SEO metadata & structured data verification
  const meta = buildPageMetadata({
    title: "IPO Centre",
    description: "Track Open and Upcoming IPOs.",
    path: "/ipo-centre",
  });
  assert(Boolean(meta.alternates?.canonical), "Canonical URL must be generated");
  assert(Boolean(meta.openGraph?.title), "Open Graph title must be generated");
  assert(Boolean(meta.twitter), "Twitter card metadata must be generated");

  const orgSchema = buildFinancialServiceOrgJsonLd();
  assert(orgSchema["@type"] === "FinancialService", "Org schema type must be FinancialService");

  const faqSchema = buildFaqPageJsonLd(faqs);
  assert(faqSchema["@type"] === "FAQPage" && faqSchema.mainEntity.length === faqs.length, "FAQ schema count mismatch");

  const bcSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);
  assert(bcSchema.itemListElement.length === 2, "Breadcrumb schema item count mismatch");

  const svcSchema = buildServiceJsonLd(financialServices[0]);
  assert(svcSchema["@type"] === "Service" && Boolean(svcSchema.url), "Service schema invalid");

  console.log("[verify-integration] All mobile validation and SEO schema assertions passed.");
}

run();
