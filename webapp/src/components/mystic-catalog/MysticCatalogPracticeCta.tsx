"use client";

import { Sparkles } from "lucide-react";
import type { PracticeId } from "@/lib/practices";
import { useUserStore } from "@/store/user";
import { ScrollReveal } from "@/components/landing/ScrollReveal";

type MysticCatalogPracticeCtaProps = {
  practiceId: PracticeId;
  title: string;
  description: string;
  buttonLabel: string;
};

export function MysticCatalogPracticeCta({
  practiceId,
  title,
  description,
  buttonLabel,
}: MysticCatalogPracticeCtaProps) {
  const requestPracticeAccess = useUserStore((state) => state.requestPracticeAccess);

  return (
    <section className="border-t border-white/10 py-12 md:py-16">
      <div className="container">
        <ScrollReveal className="mx-auto max-w-xl text-center">
          <h2 className="font-display text-2xl font-bold md:text-3xl">{title}</h2>
          <p className="text-muted-foreground mt-3 text-sm leading-relaxed md:text-base">
            {description}
          </p>
          <button
            type="button"
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#B8863C] to-[#D4A574] px-7 py-2.5 text-sm font-semibold text-[#0a0118] shadow-lg shadow-[#D4A574]/20 transition hover:from-[#D4A574] hover:to-[#E8C99A]"
            onClick={() => requestPracticeAccess(practiceId)}
          >
            <Sparkles className="h-4 w-4" aria-hidden />
            {buttonLabel}
          </button>
        </ScrollReveal>
      </div>
    </section>
  );
}