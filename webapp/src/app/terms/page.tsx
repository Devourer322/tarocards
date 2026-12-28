import { LegalBilingualPage } from "@/components/legal/LegalBilingualPage";
import { termsEn, termsRu } from "@/i18n/legal/terms";
import { legalPageMetadata } from "@/lib/legal-page-metadata";

export const dynamic = "force-static";

export const metadata = legalPageMetadata(termsEn, "/terms");

export default function TermsPage() {
  return <LegalBilingualPage en={termsEn} ru={termsRu} />;
}