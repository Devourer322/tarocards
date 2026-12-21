import type { Messages } from "@/i18n/messages";

export type SiteNavItem = {
  href: string;
  label: string;
};

/** Пункты основной навигации (header + мобильное меню). */
export function getPrimaryNav(messages: Messages["nav"]): SiteNavItem[] {
  return [
    { href: "/#tarot-readings", label: messages.readings },
    { href: "/horoscope", label: messages.horoscope },
    { href: "/astrology", label: messages.astrology },
    { href: "/numerology", label: messages.numerology },
    { href: "/runes", label: messages.runes },
    { href: "/#pricing", label: messages.pricing },
  ];
}