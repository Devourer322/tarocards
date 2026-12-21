"use client";

import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { useI18n } from "@/i18n/I18nProvider";

export function SmarterSection() {
  const { messages } = useI18n();
  const { smarterSteps, smarterSection } = messages.landing;

  return (
    <section className="py-14 lg:py-28">
      <div className="container">
        <ScrollReveal className="mx-auto max-w-3xl text-center lg:text-left">
          <h2 className="mb-4 font-display text-3xl font-bold md:text-4xl">
            {smarterSection.title}
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed md:text-base lg:text-lg">
            {smarterSection.subtitle}
          </p>
        </ScrollReveal>
        <ul className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-6">
          {smarterSteps.map((step, i) => (
            <li key={step.n}>
              <ScrollReveal
                delayMs={i * 60}
                className="glass-card relative rounded-2xl p-6 pt-10 lg:p-8"
              >
                <span className="absolute left-6 top-4 font-display text-4xl font-bold text-[#D4A574]/25">
                  {step.n}
                </span>
                <h3 className="font-accent text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                  {step.body}
                </p>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}