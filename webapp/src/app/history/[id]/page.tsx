import { SiteHeader } from "@/components/landing/SiteHeader";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { HistoryDetailPageClient } from "@/app/history/[id]/HistoryDetailPageClient";
import { createPrivatePageMetadata } from "@/lib/seo/private-page";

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