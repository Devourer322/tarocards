import { ASSETS } from "@/lib/assets";
import { buildStarPattern } from "@/lib/star-pattern";
import type { MysticCatalogCard } from "@/lib/mystic-catalog";
import { getNumerologyCatalogCopy } from "@/i18n/catalog";
import type { Locale } from "@/i18n/locales";
import { defaultLocale } from "@/i18n/locales";

const core = [
  { id: "1", glyph: "1" },
  { id: "2", glyph: "2" },
  { id: "3", glyph: "3" },
  { id: "4", glyph: "4" },
  { id: "5", glyph: "5" },
  { id: "6", glyph: "6" },
  { id: "7", glyph: "7" },
  { id: "8", glyph: "8" },
  { id: "9", glyph: "9" },
  { id: "11", glyph: "11" },
  { id: "22", glyph: "22" },
  { id: "33", glyph: "33" },
] as const;

export function getNumerologyCards(locale: Locale = defaultLocale): MysticCatalogCard[] {
  const copy = getNumerologyCatalogCopy(locale);

  return core.map((item) => {
    const text = copy[item.id]!;

    return {
      id: item.id,
      glyph: item.glyph,
      name: text.name,
      meta: text.meta,
      detail: text.detail,
      imageSrc: ASSETS.mystic.numerology(item.id),
      pattern: buildStarPattern(`numerology-${item.id}`, 7),
    };
  });
}

/** @deprecated use getNumerologyCards(locale) */
export const numerologyCards = getNumerologyCards(defaultLocale);