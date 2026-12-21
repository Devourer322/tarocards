"use client";

import { Sparkles } from "lucide-react";
import { FreeReadingCta } from "@/components/landing/FreeReadingCta";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { useI18n } from "@/i18n/I18nProvider";

export function CtaSection() {
  const { messages } = useI18n();
  const cta = messages.landing.cta;

  return (
    <section className="relative overflow-hidden py-14 lg:py-28">
      <div className="absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0118]/40 to-[#050010]" />
      </div>
      <div className="container relative z-10 text-center">
        <ScrollReveal className="mx-auto max-w-2xl">
          <h2 className="mb-5 font-display text-3xl font-bold md:text-5xl lg:mb-6">
            <span className="text-foreground">{cta.titlePrefix}</span>
            <span className="text-gold-gradient">{cta.titleAccent}</span>
          </h2>
          <p className="text-muted-foreground mb-8 text-base leading-relaxed lg:text-lg">
            {cta.body}
          </p>
          <div className="flex flex-wrap justify-center gap-3 lg:gap-4">
            <FreeReadingCta
              landingSlug="general"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#B8863C] to-[#D4A574] px-7 py-2.5 text-sm font-semibold text-[#0a0118] shadow-lg shadow-[#D4A574]/20 transition-all duration-300 hover:from-[#D4A574] hover:to-[#E8C99A]"
            >
              <Sparkles className="h-4 w-4" aria-hidden />
              {cta.button}
            </FreeReadingCta>
          </div>
          <p className="text-muted-foreground mt-4 text-xs">{cta.note}</p>
        </ScrollReveal>
      </div>
    </section>
  );
}