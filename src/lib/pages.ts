import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import routeManifest from "@/data/routeManifest.json";

export interface RouteManifestEntry {
  slugKey: string;
  mirrorFile: string;
  title: string;
  description: string;
}

export interface MirrorPageData {
  route: string;
  slugKey: string;
  mirrorFile: string;
  title: string;
  description: string;
  stylesheets: string[];
  bodyClass: string;
  jsonLd: string[];
  bodyHtml: string;
}

const manifestMap = routeManifest as Record<string, RouteManifestEntry>;

export function getAllRoutes(): string[] {
  return Object.keys(manifestMap);
}

export function getPageByRoute(route: string): MirrorPageData | null {
  const normalized = route === "/" ? "/" : `/${route.replace(/^\/+|\/+$/g, "")}`;
  const entry = manifestMap[normalized];
  if (!entry) return null;

  const filePath = path.join(
    process.cwd(),
    "src",
    "data",
    "pages",
    `${entry.slugKey}.json`,
  );
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as MirrorPageData;
}

export function buildPageMetadata(page: MirrorPageData): Metadata {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mantraassist.com";
  const canonicalUrl =
    page.route === "/" ? `${siteUrl}/` : `${siteUrl}${page.route}/`;

  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url: canonicalUrl,
      siteName: "MantraAssist",
      locale: "en_US",
      type: page.route === "/" ? "website" : "article",
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
    },
  };
}
