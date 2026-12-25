import type { SubscriptionPlan } from "@/lib/readings/access-tier";

export type MobileStoreBillingPeriod = "monthly" | "yearly";

export type MobileStoreProductDefinition = {
  productId: string;
  plan: Exclude<SubscriptionPlan, "FREE">;
  period: MobileStoreBillingPeriod;
  titleRu: string;
  subtitleRu: string;
};

export const MOBILE_STORE_PRODUCTS: readonly MobileStoreProductDefinition[] = [
  {
    productId: "arcana_plus_monthly",
    plan: "PLUS",
    period: "monthly",
    titleRu: "Plus",
    subtitleRu: "Безлимитные AI-расклады, история, без рекламы",
  },
  {
    productId: "arcana_plus_yearly",
    plan: "PLUS",
    period: "yearly",
    titleRu: "Plus",
    subtitleRu: "Оплата за год (выгоднее)",
  },
  {
    productId: "arcana_pro_monthly",
    plan: "PRO",
    period: "monthly",
    titleRu: "Pro",
    subtitleRu: "Полный доступ к астрологии и продвинутым практикам",
  },
  {
    productId: "arcana_pro_yearly",
    plan: "PRO",
    period: "yearly",
    titleRu: "Pro",
    subtitleRu: "Оплата за год (выгоднее)",
  },
] as const;

export const MOBILE_STORE_PRODUCT_IDS = MOBILE_STORE_PRODUCTS.map((p) => p.productId);

export function findMobileStoreProduct(
  productId: string,
): MobileStoreProductDefinition | undefined {
  return MOBILE_STORE_PRODUCTS.find((p) => p.productId === productId);
}

export function planFromMobileStoreProductId(productId: string): SubscriptionPlan | null {
  const def = findMobileStoreProduct(productId);
  return def?.plan ?? null;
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