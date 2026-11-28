import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MirrorPageClient } from "@/components/MirrorPageClient";
import { buildPageMetadata, getPageByRoute } from "@/lib/pages";

export function generateMetadata(): Metadata {
  const page = getPageByRoute("/");
  if (!page) return {};
  return buildPageMetadata(page);
}

export default function HomePage() {
  const page = getPageByRoute("/");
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
