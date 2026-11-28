import type { MetadataRoute } from "next";
import { getAllRoutes } from "@/lib/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://mantraassist.com").replace(/\/$/, "");
  return getAllRoutes().map((route) => ({
    url: route === "/" ? `${baseUrl}/` : `${baseUrl}${route}/`,
    lastModified: new Date("2026-11-28T00:00:00Z"),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
