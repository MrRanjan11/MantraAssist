import { sanityFetch } from "@/sanity/lib/live";
import {
  CAREERS_QUERY,
  COMPARISONS_QUERY,
  INTEGRATIONS_QUERY,
  POSTS_QUERY,
  SANITY_DOCUMENT_BY_SLUG_QUERY,
  SOLUTIONS_QUERY,
  SPECIALTIES_QUERY,
} from "@/sanity/lib/queries";
import type { SanityDocumentData } from "@/components/SanityDocumentView";
import type { SanityHubItem } from "@/components/SanityCollectionSection";

const PREFIX_TYPE_MAP: Record<string, SanityDocumentData["_type"]> = {
  blogs: "post",
  solutions: "solution",
  specializations: "specialty",
  ehr: "integration",
  competitors: "comparison",
  careers: "career",
};

export function parseSanitySlugParams(slugSegments: string[]): {
  fullSlug: string;
  leafSlug: string;
  expectedType: SanityDocumentData["_type"] | null;
} {
  const cleaned = slugSegments.map((s) => s.replace(/^\/+|\/+$/g, "")).filter(Boolean);
  const fullSlug = cleaned.join("/");
  const leafSlug = cleaned[cleaned.length - 1] || "";
  const expectedType =
    cleaned.length > 1 ? (PREFIX_TYPE_MAP[cleaned[0]] ?? null) : null;

  return { fullSlug, leafSlug, expectedType };
}

export async function fetchSanityDocumentBySegments(
  slugSegments: string[],
  options?: { stega?: boolean },
): Promise<SanityDocumentData | null> {
  const { fullSlug, leafSlug, expectedType } =
    parseSanitySlugParams(slugSegments);
  if (!leafSlug) return null;

  const { data } = await sanityFetch({
    query: SANITY_DOCUMENT_BY_SLUG_QUERY,
    params: { fullSlug, leafSlug, expectedType },
    stega: options?.stega,
  });

  return (data as SanityDocumentData | null) ?? null;
}

export interface HubConfig {
  heading: string;
  subheading: string;
  items: SanityHubItem[];
}

export const LIVE_HUB_ROUTES = new Set([
  "/blogs",
  "/solutions",
  "/specializations",
  "/ehr",
  "/competitors",
  "/careers",
]);

export async function fetchSanityHubForRoute(
  route: string,
): Promise<HubConfig | null> {
  switch (route) {
    case "/blogs": {
      const { data } = await sanityFetch({ query: POSTS_QUERY });
      const posts = (data as Array<{
        _id: string;
        title?: string;
        slug: string;
        excerpt?: string;
        author?: { name?: string };
        publishedAt?: string;
      }>) || [];
      return {
        heading: "Latest Clinical AI Insights",
        subheading: "Live from Sanity Studio",
        items: posts.map((p) => ({
          _id: p._id,
          title: p.title,
          slug: p.slug,
          meta: p.author?.name ? `By ${p.author.name}` : "Article",
          description: p.excerpt,
          href: `/blogs/${p.slug}`,
        })),
      };
    }
    case "/solutions": {
      const { data } = await sanityFetch({ query: SOLUTIONS_QUERY });
      const list = (data as Array<{
        _id: string;
        title?: string;
        slug: string;
        badge?: string;
        heroSubheadline?: string;
      }>) || [];
      return {
        heading: "MantraAssist AI Healthcare Solutions",
        subheading: "Live Product Catalog",
        items: list.map((s) => ({
          _id: s._id,
          title: s.title,
          slug: s.slug,
          meta: s.badge || "AI Solution",
          description: s.heroSubheadline,
          href: `/${s.slug}`,
        })),
      };
    }
    case "/specializations": {
      const { data } = await sanityFetch({ query: SPECIALTIES_QUERY });
      const list = (data as Array<{
        _id: string;
        title?: string;
        slug: string;
        badge?: string;
        subheadline?: string;
      }>) || [];
      return {
        heading: "Specialties Powered by MantraAssist",
        subheading: "Live Specialty Guides",
        items: list.map((s) => ({
          _id: s._id,
          title: s.title,
          slug: s.slug,
          meta: s.badge || "Medical Specialty",
          description: s.subheadline,
          href: `/specializations/${s.slug}`,
        })),
      };
    }
    case "/ehr": {
      const { data } = await sanityFetch({ query: INTEGRATIONS_QUERY });
      const list = (data as Array<{
        _id: string;
        name?: string;
        slug: string;
        category?: string;
        summary?: string;
      }>) || [];
      return {
        heading: "Supported EHR & Practice Integrations",
        subheading: "Bi-Directional Connectivity",
        items: list.map((item) => ({
          _id: item._id,
          title: item.name,
          slug: item.slug,
          meta: (item.category || "ehr").toUpperCase(),
          description: item.summary,
          href: `/ehr/${item.slug}`,
        })),
      };
    }
    case "/competitors": {
      const { data } = await sanityFetch({ query: COMPARISONS_QUERY });
      const list = (data as Array<{
        _id: string;
        title?: string;
        slug: string;
        targetEntity?: string;
        summary?: string;
      }>) || [];
      return {
        heading: "Platform Comparisons & Alternatives",
        subheading: "Live Benchmarks",
        items: list.map((c) => ({
          _id: c._id,
          title: c.title,
          slug: c.slug,
          meta: c.targetEntity ? `vs ${c.targetEntity}` : "Comparison",
          description: c.summary,
          href: `/competitors/${c.slug}`,
        })),
      };
    }
    case "/careers": {
      const { data } = await sanityFetch({ query: CAREERS_QUERY });
      const list = (data as Array<{
        _id: string;
        title?: string;
        slug: string;
        department?: string;
        location?: string;
        description?: string;
      }>) || [];
      return {
        heading: "Featured Open Roles",
        subheading: "Join MantraAssist",
        items: list.map((c) => ({
          _id: c._id,
          title: c.title,
          slug: c.slug,
          meta: [c.department, c.location].filter(Boolean).join(" • "),
          description: c.description,
          href: `/careers/${c.slug}`,
        })),
      };
    }
    default:
      return null;
  }
}
