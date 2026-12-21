import { buildStarPattern } from "@/lib/star-pattern";
import type { MysticCatalogCard } from "@/lib/mystic-catalog";
import { getRunesCatalogCopy } from "@/i18n/catalog";
import type { Locale } from "@/i18n/locales";
import { defaultLocale } from "@/i18n/locales";

/** Elder Futhark (24 runes). */
const runes = [
  { id: "fehu", glyph: "ᚠ" },
  { id: "uruz", glyph: "ᚢ" },
  { id: "thurisaz", glyph: "ᚦ" },
  { id: "ansuz", glyph: "ᚨ" },
  { id: "raidho", glyph: "ᚱ" },
  { id: "kenaz", glyph: "ᚲ" },
  { id: "gebo", glyph: "ᚷ" },
  { id: "wunjo", glyph: "ᚹ" },
  { id: "hagalaz", glyph: "ᚺ" },
  { id: "nauthiz", glyph: "ᚾ" },
  { id: "isa", glyph: "ᛁ" },
  { id: "jera", glyph: "ᛃ" },
  { id: "eihwaz", glyph: "ᛇ" },
  { id: "perthro", glyph: "ᛈ" },
  { id: "algiz", glyph: "ᛉ" },
  { id: "sowilo", glyph: "ᛋ" },
  { id: "tiwaz", glyph: "ᛏ" },
  { id: "berkano", glyph: "ᛒ" },
  { id: "ehwaz", glyph: "ᛖ" },
  { id: "mannaz", glyph: "ᛗ" },
  { id: "laguz", glyph: "ᛚ" },
  { id: "ingwaz", glyph: "ᛜ" },
  { id: "dagaz", glyph: "ᛞ" },
  { id: "othala", glyph: "ᛟ" },
] as const;

export function getRunesCards(locale: Locale = defaultLocale): MysticCatalogCard[] {
  const copy = getRunesCatalogCopy(locale);

  return runes.map((item) => {
    const text = copy[item.id]!;

    return {
      id: item.id,
      glyph: item.glyph,
      name: text.name,
      meta: text.meta,
      detail: text.detail,
      pattern: buildStarPattern(`rune-${item.id}`, 5),
    };
  });
}

/** @deprecated use getRunesCards(locale) */
export const runesCards = getRunesCards(defaultLocale);