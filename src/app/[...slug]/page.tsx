import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MirrorPageClient } from "@/components/MirrorPageClient";
import { SanityChromeWrapper } from "@/components/SanityChromeWrapper";
import { SanityCollectionSection } from "@/components/SanityCollectionSection";
import { SanityDocumentView } from "@/components/SanityDocumentView";
import styles from "@/components/SanityPage.module.css";
import {
  buildPageMetadata,
  getAllRoutes,
  getPageByRoute,
} from "@/lib/pages";
import {
  fetchSanityDocumentBySegments,
  fetchSanityHubForRoute,
  LIVE_HUB_ROUTES,
} from "@/lib/sanityPages";

export const dynamicParams = true;

interface CatchAllProps {
  params: Promise<{ slug: string[] }>;
}

export function generateStaticParams() {
  return getAllRoutes()
    .filter((route) => route !== "/" && !LIVE_HUB_ROUTES.has(route))
    .map((route) => ({
      slug: route.replace(/^\/+|\/+$/g, "").split("/"),
    }));
}

export async function generateMetadata({
  params,
}: CatchAllProps): Promise<Metadata> {
  const { slug } = await params;
  const route = `/${slug.join("/")}`;
  const page = getPageByRoute(route);
  if (page) {
    return buildPageMetadata(page);
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mantraassist.com";
  if (route === "/solutions") {
    return {
      title: "AI Healthcare Solutions | MantraAssist",
      description:
        "Explore MantraAssist Voice AI, Call Center Automation, Appointment Scheduling, RCM, and Value-Based Care solutions.",
      alternates: { canonical: `${siteUrl}/solutions` },
    };
  }

  const doc = await fetchSanityDocumentBySegments(slug, { stega: false });
  if (!doc) return {};

  const title = `${doc.title || doc.name || "MantraAssist"} | MantraAssist`;
  const description =
    doc.heroSubheadline ||
    doc.subheadline ||
    doc.summary ||
    doc.excerpt ||
    doc.description ||
    "MantraAssist AI Healthcare Automation";

  return {
    title,
    description,
    alternates: { canonical: `${siteUrl}${route}` },
    openGraph: {
      title,
      description,
      url: `${siteUrl}${route}`,
      siteName: "MantraAssist",
      type: "article",
    },
  };
}

export default async function MirrorCatchAllPage({ params }: CatchAllProps) {
  const { slug } = await params;
  const route = `/${slug.join("/")}`;
  const page = getPageByRoute(route);

  if (page) {
    let topSection: React.ReactNode = undefined;
    if (LIVE_HUB_ROUTES.has(route)) {
      const hub = await fetchSanityHubForRoute(route);
      if (hub && hub.items.length > 0) {
        topSection = (
          <SanityCollectionSection
            heading={hub.heading}
            subheading={hub.subheading}
            items={hub.items}
          />
        );
      }
    }

    return (
      <MirrorPageClient
        bodyClass={page.bodyClass}
        bodyHtml={page.bodyHtml}
        stylesheets={page.stylesheets}
        jsonLd={page.jsonLd}
        topSection={topSection}
      />
    );
  }

  // Dedicated dynamic Solutions directory page
  if (route === "/solutions") {
    const hub = await fetchSanityHubForRoute("/solutions");
    if (!hub) notFound();
    return (
      <SanityChromeWrapper>
        <main className={styles.pageShell}>
          <section className={styles.hero}>
            <div className={styles.heroInner}>
              <div className={styles.badge}>MantraAssist Platform</div>
              <h1 className={styles.title}>{hub.heading}</h1>
              <p className={styles.subtitle}>
                Purpose-built AI voice receptionists, patient scheduling, RCM
                billing workflows, and clinical automation for modern healthcare
                practices.
              </p>
            </div>
          </section>
          <SanityCollectionSection
            heading="All Solutions"
            subheading={hub.subheading}
            items={hub.items}
          />
        </main>
      </SanityChromeWrapper>
    );
  }

  // Dynamic Sanity document resolution for any newly created Post, Solution, Specialty, Career, Integration, Comparison, or Legal page
  const doc = await fetchSanityDocumentBySegments(slug);
  if (!doc) notFound();

  return (
    <SanityChromeWrapper>
      <SanityDocumentView doc={doc} />
    </SanityChromeWrapper>
  );
}
