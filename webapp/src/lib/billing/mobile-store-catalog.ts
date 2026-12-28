import type { SubscriptionPlan } from "@/lib/readings/access-tier";

export type PlusBillingMonths = 1 | 3 | 6 | 12;

export type MobileStoreProductDefinition = {
  productId: string;
  plan: "PLUS";
  months: PlusBillingMonths;
  titleRu: string;
  subtitleRu: string;
};

export const MOBILE_STORE_PRODUCTS: readonly MobileStoreProductDefinition[] = [
  {
    productId: "arcana_plus_1m",
    plan: "PLUS",
    months: 1,
    titleRu: "Plus · 1 месяц",
    subtitleRu: "Безлимитные AI-расклады, история, без рекламы",
  },
  {
    productId: "arcana_plus_3m",
    plan: "PLUS",
    months: 3,
    titleRu: "Plus · 3 месяца",
    subtitleRu: "Тот же доступ Plus, оплата раз в 3 месяца",
  },
  {
    productId: "arcana_plus_6m",
    plan: "PLUS",
    months: 6,
    titleRu: "Plus · 6 месяцев",
    subtitleRu: "Тот же доступ Plus, оплата раз в полгода",
  },
  {
    productId: "arcana_plus_12m",
    plan: "PLUS",
    months: 12,
    titleRu: "Plus · 12 месяцев",
    subtitleRu: "Год Plus — выгоднее длинный период",
  },
] as const;

/** Старые SKU в Play/App Store — только для verify продлений. */
const LEGACY_PRODUCT_PLAN: Record<string, SubscriptionPlan> = {
  arcana_plus_monthly: "PLUS",
  arcana_plus_yearly: "PLUS",
  arcana_pro_monthly: "PRO",
  arcana_pro_yearly: "PRO",
};

export const MOBILE_STORE_PRODUCT_IDS = MOBILE_STORE_PRODUCTS.map((p) => p.productId);

export function findMobileStoreProduct(
  productId: string,
): MobileStoreProductDefinition | undefined {
  return MOBILE_STORE_PRODUCTS.find((p) => p.productId === productId);
}

export function planFromMobileStoreProductId(productId: string): SubscriptionPlan | null {
  const def = findMobileStoreProduct(productId);
  if (def) {
    return def.plan;
  }
  return LEGACY_PRODUCT_PLAN[productId] ?? null;
}

export function subscriptionTierRank(plan: SubscriptionPlan): number {
  switch (plan) {
    case "PRO":
      return 2;
    case "PLUS":
      return 1;
    default:
      return 0;
  }
}

export function pickHigherSubscriptionPlan(a: SubscriptionPlan, b: SubscriptionPlan): SubscriptionPlan {
  return subscriptionTierRank(a) >= subscriptionTierRank(b) ? a : b;
}