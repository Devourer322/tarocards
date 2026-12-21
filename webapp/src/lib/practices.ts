import type { Locale } from "@/i18n/locales";
import { defaultLocale } from "@/i18n/locales";
import { messagesByLocale } from "@/i18n/messages";

export type PracticeId = "tarot" | "numerology" | "astrology" | "runes";

export type ReadingOption = {
  id: string;
  title: string;
  description: string;
  popular?: boolean;
};

export function getPracticeReadings(locale: Locale = defaultLocale) {
  return messagesByLocale[locale].practices.readings;
}

export function getPracticeTabs(locale: Locale = defaultLocale) {
  return messagesByLocale[locale].practices.services.map((service) => ({
    id: service.id,
    title: service.title,
    symbol: service.symbol,
  }));
}

/** @deprecated Используйте getPracticeReadings(locale) */
export const practiceReadings = getPracticeReadings(defaultLocale);

/** @deprecated Используйте getPracticeTabs(locale) */
export const practiceTabs = getPracticeTabs(defaultLocale);

export function getReadingTitle(practiceId: string, locale: Locale = defaultLocale): string {
  const readings = getPracticeReadings(locale);

  for (const list of Object.values(readings)) {
    const match = list.find((reading) => reading.id === practiceId);

    if (match) {
      return match.title;
    }
  }

  return practiceId;
}