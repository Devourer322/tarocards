import type { LandingPricingContent } from "@/i18n/landing/pricing/types";
import { pricingCompareTableRu } from "@/i18n/landing/pricing/compare-ru";
import { plansRu } from "@/i18n/landing/pricing/plans-ru";

export const landingPricingRu: LandingPricingContent = {
  plans: plansRu,
  compareTable: pricingCompareTableRu,
  mobileCompareRows: [
    { label: "AI-расклады таро", detail: "Безлимит → Безлимит" },
    {
      label: "Чат с Luna и Seren",
      detail: "30 сообщений в месяц → Безлимит",
    },
    { label: "Полная натальная карта", detail: "pro-only" },
    { label: "Совместимость", detail: "3/мес → Безлимит" },
    { label: "История раскладов", detail: "plus-pro" },
  ],
  ui: {
    compareSubtitle: "Лимиты совпадают с правилами в приложении.",
    featureColumn: "Функция",
    billingSave: "−40%",
    payWithCreem: "Оплатить через Creem",
    payWithCreemAlt: "Альтернатива",
    secureCreem: "Безопасная оплата через Creem",
    mobilePlusName: "Plus",
    mobileProName: "Pro",
    mobilePlusBill: "$71.88 раз в год · автопродление",
    mobileProBill: "$143.88 раз в год · автопродление",
    proOnlyLabel: "Pro",
    plusProLabel: "Plus",
  },
};