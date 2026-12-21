import type { Locale } from "@/i18n/locales";
import type { ReadingsUiMessages } from "@/i18n/readings/types";
import { readingsUiEn } from "@/i18n/readings/en";
import { readingsUiRu } from "@/i18n/readings/ru";

const byLocale: Record<Locale, ReadingsUiMessages> = {
  en: readingsUiEn,
  ru: readingsUiRu,
};

export function getReadingsUiMessages(locale: Locale): ReadingsUiMessages {
  return byLocale[locale];
}