"use client";

import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { useI18n } from "@/i18n/I18nProvider";

export function HowItWorksSection() {
  const { messages } = useI18n();
  const { howItWorks, howItWorksSection } = messages.landing;

  return (
    <section className="py-14 lg:py-28">
      <div className="container">
        <ScrollReveal className="mx-auto mb-10 max-w-2xl text-center lg:mb-14">
          <h2 className="mb-3 font-display text-3xl font-bold md:text-4xl lg:mb-4">
            {howItWorksSection.title}
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed sm:text-base lg:text-lg">
            {howItWorksSection.subtitle}
          </p>
        </ScrollReveal>
        <ol className="grid gap-4 md:grid-cols-3 lg:gap-6">
          {howItWorks.map((step, i) => (
            <li key={step.title}>
              <ScrollReveal delayMs={i * 60} className="glass-card h-full rounded-2xl p-6 lg:p-8">
                <span className="text-xs font-bold text-[#D4A574]">
                  {howItWorksSection.stepLabel} {i + 1}
                </span>
                <h3 className="mt-2 font-accent text-lg font-semibold text-foreground lg:text-xl">
                  {step.title}
                </h3>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                  {step.body}
                </p>
              </ScrollReveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}