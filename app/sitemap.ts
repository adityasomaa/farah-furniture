import type { MetadataRoute } from "next";
import { legalNav, nav } from "@/lib/site";

const BASE = "https://farah-furniture.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = new Date("2026-02-06");

  return [
    ...nav.map((item) => ({
      url: `${BASE}${item.href === "/" ? "" : item.href}`,
      lastModified: updated,
      changeFrequency: "monthly" as const,
      priority: item.href === "/" ? 1 : 0.8,
    })),
    ...legalNav.map((item) => ({
      url: `${BASE}${item.href}`,
      lastModified: updated,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
