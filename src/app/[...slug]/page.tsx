import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MirrorPageClient } from "@/components/MirrorPageClient";
import {
  buildPageMetadata,
  getAllRoutes,
  getPageByRoute,
} from "@/lib/pages";

interface CatchAllProps {
  params: Promise<{ slug: string[] }>;
}

export function generateStaticParams() {
  return getAllRoutes()
    .filter((route) => route !== "/")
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
  if (!page) return {};
  return buildPageMetadata(page);
}

export default async function MirrorCatchAllPage({ params }: CatchAllProps) {
  const { slug } = await params;
  const route = `/${slug.join("/")}`;
  const page = getPageByRoute(route);
  if (!page) notFound();

  return (
    <MirrorPageClient
      bodyClass={page.bodyClass}
      bodyHtml={page.bodyHtml}
      stylesheets={page.stylesheets}
      jsonLd={page.jsonLd}
    />
  );
}
