"use client";

import Link from "next/link";
import { useMemo } from "react";
import { Sparkles } from "lucide-react";
import { AdvancedReadingsBlur } from "@/components/landing/AdvancedReadingsBlur";
import { ReadingScenarioButton } from "@/components/landing/ReadingScenarioButton";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { buildReadingCategories } from "@/i18n/landing/build-reading-categories";
import { useI18n } from "@/i18n/I18nProvider";
import { hasPremiumSubscription } from "@/lib/readings/access-tier";
import { useUserStore } from "@/store/user";

export function ReadingsSection() {
  const { messages } = useI18n();
  const user = useUserStore((state) => state.user);
  const readingCategories = useMemo(
    () => buildReadingCategories(messages.landing),
    [messages.landing],
  );
  const copy = messages.landing.readingsSection;
  const premiumUnlocked = hasPremiumSubscription(
    user
      ? {
          subscriptionPlan: user.subscriptionPlan,
          availablePractice: user.availablePractice,
        }
      : null,
  );

  const basicCategories = readingCategories.filter((cat) => cat.tier === "basic");
  const advancedCategories = readingCategories.filter((cat) => cat.tier === "advanced");

  return (
    <section
      id="tarot-readings"
      className="relative overflow-hidden py-14 lg:pb-28 lg:pt-12"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-[#D4A574]/8 blur-[120px]"
        aria-hidden
      />
      <div className="relative z-10 container">
        <ScrollReveal className="mx-auto mb-10 max-w-3xl text-center lg:mb-12">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D4A574]/20 bg-[#D4A574]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#E8C99A] lg:mb-4">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            {copy.badge}
          </span>
          <h2 className="font-display text-3xl font-bold md:text-4xl">{copy.title}</h2>
          <p className="text-muted-foreground mt-3 text-base leading-7 md:text-lg lg:mt-4">
            {copy.subtitle}
          </p>
        </ScrollReveal>

        <div className="space-y-10 md:space-y-12 lg:space-y-14">
          {basicCategories.map((cat, ci) => (
            <ScrollReveal key={cat.categoryKey} delayMs={ci * 80}>
              <div>
                <div className="mb-3 flex items-center gap-3 lg:mb-4">
                  <h3 className="font-accent text-lg font-semibold md:text-xl lg:text-2xl">
                    {cat.title}
                  </h3>
                  <span className="rounded-full border border-[#D4A574]/20 bg-[#D4A574]/[0.08] px-2.5 py-0.5 text-xs text-[#E8C99A]">
                    {cat.count}
                  </span>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {cat.items.map((item) => (
                    <li key={item.slug}>
                      <ReadingScenarioButton
                        slug={item.slug}
                        title={item.title}
                        description={item.description}
                        thumb={item.thumb}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <AdvancedReadingsBlur
          categories={advancedCategories}
          locked={!premiumUnlocked}
          title={copy.advancedGate.title}
          description={copy.advancedGate.description}
          ctaLabel={copy.advancedGate.ctaLabel}
          ctaHref={copy.advancedGate.ctaHref}
        />

        <p className="mt-10 text-center">
          <Link
            href="/readings"
            className="text-sm font-semibold text-[#D4A574] hover:underline"
          >
            {copy.exploreAll}
          </Link>
        </p>
      </div>
    </section>
  );
}