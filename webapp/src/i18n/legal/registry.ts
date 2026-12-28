import type { LegalDocument } from "@/i18n/legal/types";
import { contentSafetyEn, contentSafetyRu } from "@/i18n/legal/content-safety";
import { disclaimerEn, disclaimerRu } from "@/i18n/legal/disclaimer";
import { privacyEn, privacyRu } from "@/i18n/legal/privacy";
import { refundsEn, refundsRu } from "@/i18n/legal/refunds";
import { termsEn, termsRu } from "@/i18n/legal/terms";

export const LEGAL_PAGE_SLUGS = [
  "privacy",
  "refunds",
  "content-safety",
  "terms",
  "disclaimer",
] as const;

export type LegalPageSlug = (typeof LEGAL_PAGE_SLUGS)[number];

type LegalPair = { en: LegalDocument; ru: LegalDocument };

export const legalDocuments: Record<LegalPageSlug, LegalPair> = {
  privacy: { en: privacyEn, ru: privacyRu },
  refunds: { en: refundsEn, ru: refundsRu },
  "content-safety": { en: contentSafetyEn, ru: contentSafetyRu },
  terms: { en: termsEn, ru: termsRu },
  disclaimer: { en: disclaimerEn, ru: disclaimerRu },
};

export function isLegalPageSlug(value: string): value is LegalPageSlug {
  return (LEGAL_PAGE_SLUGS as readonly string[]).includes(value);
}