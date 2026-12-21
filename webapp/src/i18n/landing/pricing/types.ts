export type Billing = "monthly" | "annual";
export type PlanKey = "free" | "plus" | "pro";

export type PlanCopy = {
  name: string;
  strike?: Record<Billing, string | undefined>;
  price: Record<Billing, { amount: string; period: string }>;
  tagline?: Record<Billing, string>;
  shortBill?: Record<Billing, string>;
  badge?: string;
  cta: { label: string; href: string };
  creem?: { href: string };
  features: string[];
  includesLabel?: string;
  legal?: Record<Billing, { charge: string; cancel: string }>;
};

export type PricingCompareCell = "check" | "dash" | string;

export type PricingCompareRow =
  | { kind: "section"; label: string }
  | {
      kind: "feature";
      label: string;
      free: PricingCompareCell;
      plus: PricingCompareCell;
      pro: PricingCompareCell;
    };

export type MobilePricingCompareRow = {
  label: string;
  detail: string;
};

export type PricingUiCopy = {
  compareSubtitle: string;
  featureColumn: string;
  billingSave: string;
  payWithCreem: string;
  payWithCreemAlt: string;
  secureCreem: string;
  mobilePlusName: string;
  mobileProName: string;
  mobilePlusBill: string;
  mobileProBill: string;
  proOnlyLabel: string;
  plusProLabel: string;
};

export type LandingPricingContent = {
  plans: Record<PlanKey, PlanCopy>;
  compareTable: PricingCompareRow[];
  mobileCompareRows: MobilePricingCompareRow[];
  ui: PricingUiCopy;
};