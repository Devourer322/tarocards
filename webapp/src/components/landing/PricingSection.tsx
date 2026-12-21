"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Crown, Minus, Moon } from "lucide-react";
import { ASSETS } from "@/lib/assets";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { useI18n } from "@/i18n/I18nProvider";
import type {
  Billing,
  PlanCopy,
  PlanKey,
  PricingCompareCell,
} from "@/i18n/landing/pricing";

export function PricingSection() {
  const { messages } = useI18n();
  const section = messages.landing.pricingSection;
  const pricing = messages.pricing;
  const [billing, setBilling] = useState<Billing>("annual");

  return (
    <section id="pricing" className="relative z-10 py-14 md:py-36 lg:py-28">
      <ScrollReveal>
        <div className="mx-auto mb-12 px-4 text-center md:px-8">
          <p className="text-muted-foreground mb-2 text-xs font-semibold uppercase tracking-[0.2em]">
            {section.eyebrow}
          </p>
          <h2 className="mb-6 font-display text-3xl font-bold text-pretty lg:text-4xl">
            {section.title}
          </h2>
          <p className="text-muted-foreground mx-auto mb-4 max-w-xl lg:max-w-none lg:text-lg">
            {section.subtitle}
          </p>
        </div>
      </ScrollReveal>

      <MobilePricingCompare pricing={pricing} />

      <div className="container hidden md:block">
        <div className="mb-10 flex justify-center">
          <div className="inline-flex rounded-full border border-white/10 bg-white/5 p-1">
            <BillingToggle
              label={section.billingMonthly}
              active={billing === "monthly"}
              onClick={() => setBilling("monthly")}
            />
            <BillingToggle
              label={section.billingAnnual}
              extra={pricing.ui.billingSave}
              active={billing === "annual"}
              onClick={() => setBilling("annual")}
            />
          </div>
        </div>

        <ul className="grid gap-6 lg:grid-cols-3">
          {(Object.keys(pricing.plans) as PlanKey[]).map((key) => (
            <PlanCard
              key={key}
              planKey={key}
              plan={pricing.plans[key]}
              billing={billing}
              ui={pricing.ui}
            />
          ))}
        </ul>

        <CompareTable
          title={section.compareTitle}
          subtitle={pricing.ui.compareSubtitle}
          featureColumn={pricing.ui.featureColumn}
          plans={pricing.plans}
          rows={pricing.compareTable}
        />
      </div>
    </section>
  );
}

function PlanCard({
  planKey,
  plan,
  billing,
  ui,
}: {
  planKey: PlanKey;
  plan: PlanCopy;
  billing: Billing;
  ui: { payWithCreem: string; payWithCreemAlt: string; secureCreem: string };
}) {
  const price = plan.price[billing];
  const strike = plan.strike?.[billing];
  const legal = plan.legal?.[billing];

  return (
    <li
      className={`glass-card flex flex-col rounded-2xl border p-6 ${
        planKey === "pro"
          ? "border-[#D4A574]/35 ring-1 ring-[#D4A574]/20"
          : ""
      }`}
    >
      {plan.badge && (
        <span className="mb-2 w-fit rounded-full bg-[#D4A574]/15 px-2 py-0.5 text-xs font-semibold text-[#D4A574]">
          {plan.badge}
        </span>
      )}
      <h3 className="font-display text-xl font-semibold">{plan.name}</h3>

      {strike && (
        <p className="text-muted-foreground mt-2 text-xs line-through">{strike}</p>
      )}
      <p className="mt-2">
        <span className="text-gold-gradient text-2xl font-bold">{price.amount}</span>
        <span className="text-muted-foreground text-sm font-medium">
          {price.period}
        </span>
      </p>

      {plan.tagline?.[billing] && (
        <p className="text-muted-foreground mt-2 text-sm leading-snug">
          {plan.tagline[billing]}
        </p>
      )}
      {plan.shortBill?.[billing] && (
        <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
          {plan.shortBill[billing]}
        </p>
      )}

      {planKey === "free" ? (
        <Link href={plan.cta.href} className="btn-ghost mt-6 w-full">
          {plan.cta.label}
        </Link>
      ) : (
        <Link href={plan.cta.href} className="btn-gold mt-6 w-full">
          {planKey === "plus" ? (
            <Moon className="size-4" aria-hidden />
          ) : (
            <Crown className="size-4" aria-hidden />
          )}
          {plan.cta.label}
        </Link>
      )}

      {legal && (
        <div className="text-muted-foreground mt-4 space-y-2 text-xs leading-relaxed">
          <p>{legal.charge}</p>
          <p>{legal.cancel}</p>
        </div>
      )}

      {plan.creem && (
        <div className="mt-4">
          <p className="sr-only">{ui.payWithCreemAlt}</p>
          <Link href={plan.creem.href} className="btn-creem">
            <Image
              src={ASSETS.brand.creem}
              alt=""
              width={20}
              height={20}
              className="rounded-full"
            />
            {ui.payWithCreem}
          </Link>
          <p className="text-muted-foreground mt-2 text-center text-xs">
            {ui.secureCreem}
          </p>
        </div>
      )}

      {plan.includesLabel && (
        <p className="text-muted-foreground mt-6 text-xs font-medium">
          {plan.includesLabel}
        </p>
      )}

      <ul className="text-muted-foreground mt-3 flex-1 space-y-2 text-sm">
        {plan.features.map((f) => (
          <li key={f} className="flex gap-2">
            <span className="text-[#D4A574]">•</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>
    </li>
  );
}

function MobilePricingCompare({
  pricing,
}: {
  pricing: {
    mobileCompareRows: { label: string; detail: string }[];
    ui: {
      mobilePlusName: string;
      mobileProName: string;
      mobilePlusBill: string;
      mobileProBill: string;
      proOnlyLabel: string;
      plusProLabel: string;
    };
  };
}) {
  const [focus, setFocus] = useState<"plus" | "pro">("plus");
  const { ui } = pricing;

  const planBtnClass = (active: boolean) =>
    `flex flex-col items-start rounded-xl border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A574]/50 ${
      active
        ? "border-[#D4A574]/40 bg-white/[0.04]"
        : "border-foreground/10 bg-foreground/[0.02]"
    }`;

  return (
    <div className="container md:hidden" data-testid="pricing-mobile-compare">
      <div className="glass-card mx-auto mb-6 max-w-md rounded-2xl border p-4">
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            aria-pressed={focus === "plus"}
            className={planBtnClass(focus === "plus")}
            onClick={() => setFocus("plus")}
          >
            <span className="text-sm font-semibold">{ui.mobilePlusName}</span>
            <span className="text-gold-gradient text-xl font-bold">$5.99</span>
            <span className="text-muted-foreground text-xs">/month</span>
            <span className="text-muted-foreground mt-1 text-[11px] leading-snug">
              {ui.mobilePlusBill}
            </span>
          </button>
          <button
            type="button"
            aria-pressed={focus === "pro"}
            className={planBtnClass(focus === "pro")}
            onClick={() => setFocus("pro")}
          >
            <span className="text-sm font-semibold">{ui.mobileProName}</span>
            <span className="text-gold-gradient text-xl font-bold">$11.99</span>
            <span className="text-muted-foreground text-xs">/month</span>
            <span className="text-muted-foreground mt-1 text-[11px] leading-snug">
              {ui.mobileProBill}
            </span>
          </button>
        </div>

        <ul className="mt-4 space-y-2">
          {pricing.mobileCompareRows.map((row) => (
            <li
              key={row.label}
              className="grid grid-cols-[1rem_minmax(0,0.9fr)_minmax(0,1.1fr)] items-start gap-2.5 text-sm"
            >
              <Check
                className="mt-0.5 size-4 shrink-0 text-[#D4A574]"
                aria-hidden
              />
              <span className="min-w-0 text-pretty">{row.label}</span>
              <span className="text-muted-foreground min-w-0 text-right text-xs leading-relaxed text-pretty">
                {row.detail === "pro-only" ? (
                  <span className="inline-flex items-center gap-1">
                    <Minus className="size-3" aria-hidden />
                    <span aria-hidden>·</span>
                    {ui.proOnlyLabel}
                    <Check className="size-3 text-[#D4A574]" aria-hidden />
                  </span>
                ) : row.detail === "plus-pro" ? (
                  <span className="inline-flex items-center gap-1">
                    <Minus className="size-3" aria-hidden />
                    <span aria-hidden>·</span>
                    {ui.plusProLabel}
                    <Check className="size-3 text-[#D4A574]" aria-hidden />
                  </span>
                ) : (
                  row.detail
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function BillingToggle({
  label,
  extra,
  active,
  onClick,
}: {
  label: string;
  extra?: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full px-4 py-2 text-sm font-medium transition ${active ? "bg-gradient-to-r from-[#B8863C] to-[#D4A574] text-[#0a0118]" : "text-muted-foreground hover:text-foreground"}`}
    >
      {label}
      {extra && (
        <span
          className={`ml-1 text-xs ${active ? "text-[#0a0118]/80" : "text-[#D4A574]"}`}
        >
          {extra}
        </span>
      )}
    </button>
  );
}

function CompareCell({ value }: { value: PricingCompareCell }) {
  if (value === "check") {
    return <Check className="mx-auto size-4 text-[#D4A574]" aria-hidden />;
  }
  if (value === "dash") {
    return <span className="text-muted-foreground">—</span>;
  }
  return <>{value}</>;
}

function CompareTable({
  title,
  subtitle,
  featureColumn,
  plans,
  rows,
}: {
  title: string;
  subtitle: string;
  featureColumn: string;
  plans: Record<PlanKey, PlanCopy>;
  rows: import("@/i18n/landing/pricing").PricingCompareRow[];
}) {
  return (
    <div className="mt-14">
      <h3 className="text-center font-display text-xl font-semibold">{title}</h3>
      <p className="text-muted-foreground mt-2 text-center text-xs">{subtitle}</p>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.03]">
              <th className="text-muted-foreground px-4 py-3 font-medium">
                {featureColumn}
              </th>
              <th className="px-4 py-3 font-medium">{plans.free.name}</th>
              <th className="px-4 py-3 font-medium">{plans.plus.name}</th>
              <th className="px-4 py-3 font-medium">{plans.pro.name}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) =>
              row.kind === "section" ? (
                <tr
                  key={`section-${row.label}`}
                  className="border-b border-white/10 bg-white/[0.02]"
                >
                  <td
                    colSpan={4}
                    className="text-muted-foreground px-4 py-2 text-xs font-semibold uppercase tracking-wide"
                  >
                    {row.label}
                  </td>
                </tr>
              ) : (
                <tr key={`row-${row.label}`} className="border-b border-white/5">
                  <td className="text-muted-foreground px-4 py-3">{row.label}</td>
                  <td className="px-4 py-3 text-center align-top text-foreground sm:text-left">
                    <CompareCell value={row.free} />
                  </td>
                  <td className="px-4 py-3 text-center align-top text-foreground sm:text-left">
                    <CompareCell value={row.plus} />
                  </td>
                  <td className="px-4 py-3 text-center align-top text-foreground sm:text-left">
                    <CompareCell value={row.pro} />
                  </td>
                </tr>
              ),
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}