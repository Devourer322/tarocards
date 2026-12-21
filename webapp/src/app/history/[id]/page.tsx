import { SiteHeader } from "@/components/landing/SiteHeader";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { HistoryDetailPageClient } from "@/app/history/[id]/HistoryDetailPageClient";
import { createPrivatePageMetadata } from "@/lib/seo/private-page";

/** GitHub Pages (`output: "export"`): без предгенерённых id. На Node `dynamicParams` остаётся true. */
export function generateStaticParams() {
  return [];
}

export const dynamicParams = process.env.GITHUB_PAGES === "true" ? false : true;

export const metadata = createPrivatePageMetadata(
  "Reading detail",
  "Saved reading details.",
);

export default function HistoryDetailPage() {
  return (
    <>
      <SiteHeader />
      <HistoryDetailPageClient />
      <SiteFooter />
    </>
  );
}