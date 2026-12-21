import type { Locale } from "@/i18n/locales";
import type { CatalogUiCopy } from "@/i18n/catalog/types";

const catalogUiByLocale: Record<Locale, CatalogUiCopy> = {
  ru: {
    flipCardAria:
      "{name} — {topic}. Наведите или нажмите, чтобы увидеть стилизованный звёздный узор.",
  },
  en: {
    flipCardAria:
      "{name} — {topic}. Hover or tap to reveal the stylized star pattern.",
  },
};

export function getCatalogUi(locale: Locale): CatalogUiCopy {
  return catalogUiByLocale[locale];
}

export function formatFlipCardAria(
  template: string,
  name: string,
  topic: string,
): string {
  return template.replace("{name}", name).replace("{topic}", topic);
}