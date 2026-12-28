import { LegalBilingualPage } from "@/components/legal/LegalBilingualPage";
import { refundsEn, refundsRu } from "@/i18n/legal/refunds";
import { legalPageMetadata } from "@/lib/legal-page-metadata";

export const dynamic = "force-static";

export const metadata = legalPageMetadata(refundsEn, "/refunds");

export default function RefundsPage() {
  return <LegalBilingualPage en={refundsEn} ru={refundsRu} />;
}