import { LegalBilingualPage } from "@/components/legal/LegalBilingualPage";
import { disclaimerEn, disclaimerRu } from "@/i18n/legal/disclaimer";
import { legalPageMetadata } from "@/lib/legal-page-metadata";

export const dynamic = "force-static";

export const metadata = legalPageMetadata(disclaimerEn, "/disclaimer");

export default function DisclaimerPage() {
  return <LegalBilingualPage en={disclaimerEn} ru={disclaimerRu} />;
}