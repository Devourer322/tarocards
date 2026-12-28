import { SiteFooter } from "@/components/landing/SiteFooter";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { LegalDocumentContent } from "@/components/legal/LegalDocumentContent";
import type { LegalDocument } from "@/i18n/legal/types";

type Props = {
  en: LegalDocument;
  ru: LegalDocument;
};

export function LegalBilingualPage({ en, ru }: Props) {
  return (
    <>
      <SiteHeader />
      <LegalDocumentContent doc={en} lang="en" />
      <div className="container max-w-3xl border-t border-white/10 px-4" />
      <LegalDocumentContent doc={ru} lang="ru" />
      <SiteFooter />
    </>
  );
}