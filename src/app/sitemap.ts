import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/siteConfig";
import { financialServices } from "@/data/services";

const SHOW_PRICING = false;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.urls.siteUrl.replace(/\/$/, "");
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/ipo-centre",
    "/open-account",
    "/contact",
    ...(SHOW_PRICING ? ["/pricing"] : []),
    "/faqs",
    "/downloads",
    "/regulatory",
  ];

  const serviceRoutes = financialServices.map((s) => `/services/${s.slug}`);

  return [...staticRoutes, ...serviceRoutes].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/ipo-centre" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
