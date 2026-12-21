"use client";

import Link from "next/link";
import type { ReadingCategory } from "@/lib/landing-data";
import { Lock } from "lucide-react";
import { ReadingScenarioButton } from "@/components/landing/ReadingScenarioButton";
import { ScrollReveal } from "@/components/landing/ScrollReveal";

type AdvancedReadingsBlurProps = {
  categories: ReadingCategory[];
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  locked: boolean;
};

export function AdvancedReadingsBlur({
  categories,
  title,
  description,
  ctaLabel,
  ctaHref,
  locked,
}: AdvancedReadingsBlurProps) {
  if (categories.length === 0) {
    return null;
  }

  return (
    <div className="relative mt-4">
      <div
        className={
          locked
            ? "pointer-events-none select-none space-y-10 blur-[6px] md:space-y-12 lg:space-y-14"
            : "space-y-10 md:space-y-12 lg:space-y-14"
        }
        aria-hidden={locked}
      >
        {categories.map((cat, ci) => (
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

      {locked && (
        <div className="pointer-events-none absolute inset-0 flex items-end justify-center bg-gradient-to-t from-[#070116] via-[#070116]/85 to-transparent pb-6 pt-24 md:items-center md:pb-0 md:pt-0">
          <div className="pointer-events-auto mx-auto max-w-md rounded-3xl border border-[#D4A574]/25 bg-[#0a0218]/95 px-6 py-8 text-center shadow-xl shadow-black/40 backdrop-blur-md">
            <span className="mx-auto mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4A574]/30 bg-[#D4A574]/10 text-[#E8C99A]">
              <Lock className="h-5 w-5" aria-hidden />
            </span>
            <h3 className="font-display text-xl font-semibold tracking-wide">{title}</h3>
            <p className="text-muted-foreground mt-3 text-sm leading-relaxed md:text-base">
              {description}
            </p>
            <Link href={ctaHref} className="btn-gold mt-6 inline-flex w-full justify-center">
              {ctaLabel}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}