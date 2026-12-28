import type { Metadata } from "next";
import type { LegalDocument } from "@/i18n/legal/types";
import { siteConfig } from "@/lib/seo/site";

export function legalPageMetadata(doc: LegalDocument, pathname: string): Metadata {
  const canonicalUrl = `${siteConfig.url.replace(/\/$/, "")}${pathname}`;

  return {
    title: doc.metaTitle,
    description: doc.metaDescription,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: doc.metaTitle,
      description: doc.metaDescription,
      url: canonicalUrl,
    },
    robots: { index: true, follow: true },
  };
}