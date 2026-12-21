import type { Locale } from "@/i18n/locales";
import { landingPricingEn } from "@/i18n/landing/pricing/en";
import { landingPricingRu } from "@/i18n/landing/pricing/ru";
import type { LandingPricingContent } from "@/i18n/landing/pricing/types";

export type {
  Billing,
  PlanKey,
  PlanCopy,
  PricingCompareCell,
  PricingCompareRow,
  LandingPricingContent,
} from "@/i18n/landing/pricing/types";

const byLocale: Record<Locale, LandingPricingContent> = {
  en: landingPricingEn,
  ru: landingPricingRu,
};

export function getLandingPricingContent(locale: Locale): LandingPricingContent {
  return byLocale[locale];
}

export { landingPricingEn } from "@/i18n/landing/pricing/en";
export { landingPricingRu } from "@/i18n/landing/pricing/ru";