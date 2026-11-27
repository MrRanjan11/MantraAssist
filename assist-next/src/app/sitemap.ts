import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  return [
    {
      url: `${baseUrl}/`,
      lastModified: new Date("2026-11-23T05:46:56Z"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
