import {
  mobilePricingCompareRows,
  pricingCompareTable,
} from "@/lib/landing-data";
import type { LandingPricingContent } from "@/i18n/landing/pricing/types";
import { plansEn } from "@/i18n/landing/pricing/plans-en";

export const landingPricingEn: LandingPricingContent = {
  plans: plansEn,
  compareTable: pricingCompareTable,
  mobileCompareRows: mobilePricingCompareRows.map((row) => ({
    label: row.label,
    detail: row.detail,
  })),
  ui: {
    compareSubtitle: "These limits come from the same rules enforced by the app.",
    featureColumn: "Feature",
    billingSave: "Save 40%",
    payWithCreem: "Pay with Creem",
    payWithCreemAlt: "Alternative",
    secureCreem: "Secure checkout through Creem",
    mobilePlusName: "Plus",
    mobileProName: "Pro",
    mobilePlusBill: "$71.88 billed once a year · auto-renews",
    mobileProBill: "$143.88 billed once a year · auto-renews",
    proOnlyLabel: "Pro",
    plusProLabel: "Plus",
  },
};