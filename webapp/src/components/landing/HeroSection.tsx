"use client";

import Link from "next/link";
import { Sparkles, Star } from "lucide-react";
import { FreeReadingCta } from "@/components/landing/FreeReadingCta";
import { HeroTarotFan } from "@/components/landing/HeroTarotFan";
import { useI18n } from "@/i18n/I18nProvider";

export function HeroSection() {
  const { messages } = useI18n();
  const { hero } = messages.landing;

  return (
    <section className="relative flex items-center overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(184,136,78,0.12),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_60%,rgba(139,92,246,0.06),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_30%_at_20%_80%,rgba(139,92,246,0.05),transparent)]" />
      </div>

      <div className="relative z-10 container pb-14 pt-24 md:pb-20 md:pt-28 lg:pb-10 lg:pt-24 xl:pb-12 xl:pt-28">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0 text-center lg:text-left">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[#E8C99A] sm:px-4 sm:py-2 sm:text-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              {hero.badge}
            </span>
            <h1 className="mb-5 font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl lg:mb-6 lg:text-7xl lg:leading-[79.2px] lg:tracking-[-1.8px]">
              <span className="text-foreground">{hero.titlePrefix}</span>
              <span className="text-gold-gradient">{hero.titleAccent}</span>
            </h1>
            <p className="text-muted-foreground mx-auto mb-6 max-w-xl text-base leading-relaxed md:text-lg lg:mx-0 lg:mb-8">
              {hero.subtitle}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <FreeReadingCta
                landingSlug="general"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#B8863C] to-[#D4A574] px-6 py-2.5 text-sm font-semibold text-[#0a0118] shadow-lg shadow-[#D4A574]/20 transition-all duration-300 hover:from-[#D4A574] hover:to-[#E8C99A]"
              >
                <Sparkles className="h-4 w-4" aria-hidden />
                {hero.ctaFree}
              </FreeReadingCta>
              <Link
                href="/horoscope"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#D4A574]/25 bg-white/5 px-6 py-2.5 text-sm font-semibold text-foreground backdrop-blur-sm transition hover:border-[#D4A574]/40 hover:bg-white/10"
              >
                <Star className="h-4 w-4" aria-hidden />
                {hero.ctaHoroscope}
              </Link>
            </div>
            <div className="mt-8 lg:hidden">
              <HeroTarotFan />
            </div>
          </div>
          <div className="hidden lg:block">
            <HeroTarotFan />
          </div>
        </div>
      </div>
    </section>
  );
}