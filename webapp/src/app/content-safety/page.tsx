import { LegalBilingualPage } from "@/components/legal/LegalBilingualPage";
import { contentSafetyEn, contentSafetyRu } from "@/i18n/legal/content-safety";
import { legalPageMetadata } from "@/lib/legal-page-metadata";

export const dynamic = "force-static";

export const metadata = legalPageMetadata(contentSafetyEn, "/content-safety");

export default function ContentSafetyPage() {
  return <LegalBilingualPage en={contentSafetyEn} ru={contentSafetyRu} />;
}