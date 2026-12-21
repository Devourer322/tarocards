import { SiteHeader } from "@/components/landing/SiteHeader";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { HistoryPageClient } from "@/app/history/HistoryPageClient";
import { createPrivatePageMetadata } from "@/lib/seo/private-page";

export const metadata = createPrivatePageMetadata(
  "History",
  "Archive of saved readings.",
);

export default function HistoryPage() {
  return (
    <>
      <SiteHeader />
      <HistoryPageClient />
      <SiteFooter />
    </>
  );
}