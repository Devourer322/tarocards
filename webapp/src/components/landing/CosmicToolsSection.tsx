"use client";

import Link from "next/link";
import {
  Grid3x3,
  Heart,
  Sparkles,
  Sun,
  type LucideIcon,
} from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import type { CosmicToolIcon } from "@/i18n/landing/types";
import { useI18n } from "@/i18n/I18nProvider";

const iconMap: Record<CosmicToolIcon, LucideIcon> = {
  sparkles: Sparkles,
  sun: Sun,
  heart: Heart,
  grid: Grid3x3,
};

export function CosmicToolsSection() {
  const { messages } = useI18n();
  const { cosmicTools, cosmicToolsSection, cosmicToolsLink } = messages.landing;

  return (
    <section className="py-14 lg:py-28">
      <div className="container">
        <ScrollReveal className="mx-auto mb-10 max-w-2xl text-center lg:mb-14">
          <h2 className="mb-3 font-display text-3xl font-bold md:text-4xl lg:mb-4">
            <span className="text-foreground">{cosmicToolsSection.titlePrefix}</span>
            <span className="text-gold-gradient">{cosmicToolsSection.titleAccent}</span>
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed sm:text-base lg:text-lg">
            {cosmicToolsSection.subtitle}
          </p>
        </ScrollReveal>

        <ul className="grid gap-4 md:grid-cols-2 lg:gap-6 xl:grid-cols-4">
          {cosmicTools.map((tool, i) => {
            const Icon = iconMap[tool.icon];
            return (
              <li key={tool.title}>
                <ScrollReveal delayMs={i * 60}>
                  <div className="glass-card group relative overflow-hidden rounded-2xl p-6 transition-all duration-500 hover:border-white/15 lg:p-8">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#D4A574]/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="relative z-10">
                      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4A574]/20 bg-[#D4A574]/10 lg:mb-5 lg:h-12 lg:w-12">
                        <Icon className="h-5 w-5 text-[#D4A574]" aria-hidden />
                      </div>
                      <h3 className="mb-2 font-accent text-lg font-semibold text-foreground lg:text-xl">
                        {tool.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {tool.body}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              </li>
            );
          })}
        </ul>

        <p className="mt-10 text-center">
          <Link
            href="/destiny-matrix"
            className="text-sm font-semibold text-[#D4A574] hover:underline"
          >
            {cosmicToolsLink}
          </Link>
        </p>
      </div>
    </section>
  );
}