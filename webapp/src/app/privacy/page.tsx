import { LegalBilingualPage } from "@/components/legal/LegalBilingualPage";
import { privacyEn, privacyRu } from "@/i18n/legal/privacy";
import { legalPageMetadata } from "@/lib/legal-page-metadata";

export const dynamic = "force-static";

export const metadata = legalPageMetadata(privacyEn, "/privacy");

export default function PrivacyPage() {
  return <LegalBilingualPage en={privacyEn} ru={privacyRu} />;
}