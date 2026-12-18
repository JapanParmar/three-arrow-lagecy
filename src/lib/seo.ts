import type { Metadata } from "next";
import { siteConfig } from "@/config/siteConfig";
import type { FaqItem } from "@/data/faqs";
import type { FinancialService } from "@/data/services";

export function getAbsoluteUrl(path: string): string {
  const base = siteConfig.urls.siteUrl.replace(/\/$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return cleanPath === "/" ? base : `${base}${cleanPath}`;
}

export function buildPageMetadata(input: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const canonicalUrl = getAbsoluteUrl(input.path);
  return {
    title: input.title,
    description: input.description,
    ...(input.keywords ? { keywords: input.keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${input.title} | ${siteConfig.brand.name}`,
      description: input.description,
      url: canonicalUrl,
      siteName: siteConfig.brand.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: "/images/three-arrows-logo.png",
          width: 512,
          height: 512,
          alt: `${siteConfig.brand.name} — ${siteConfig.brand.partnerAssociation}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${input.title} | ${siteConfig.brand.name}`,
      description: input.description,
      images: ["/images/three-arrows-logo.png"],
    },
  };
}

export function buildFinancialServiceOrgJsonLd() {
  const base = siteConfig.urls.siteUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    name: siteConfig.brand.name,
    description: siteConfig.brand.summary,
    url: base,
    logo: `${base}/images/three-arrows-logo.png`,
    slogan: siteConfig.brand.tagline,
    areaServed: "IN",
    ...(siteConfig.contact.phoneConfigured
      ? { telephone: siteConfig.contact.phoneDisplay }
      : {}),
    ...(siteConfig.contact.emailConfigured
      ? { email: siteConfig.contact.emailDisplay }
      : {}),
  };
}

export function buildFaqPageJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.slice(0, 25).map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: getAbsoluteUrl(item.path),
    })),
  };
}

export function buildServiceJsonLd(service: FinancialService) {
  const url = getAbsoluteUrl(`/services/${service.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.category,
    description: service.overview,
    url,
    provider: {
      "@type": "FinancialService",
      name: siteConfig.brand.name,
      url: siteConfig.urls.siteUrl.replace(/\/$/, ""),
    },
    areaServed: "IN",
  };
}
