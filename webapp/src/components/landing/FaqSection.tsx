"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { useI18n } from "@/i18n/I18nProvider";

export function FaqSection() {
  const { messages } = useI18n();
  const { faq, faqSection } = messages.landing;
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-14 lg:py-28">
      <div className="container">
        <ScrollReveal className="mx-auto mb-10 max-w-2xl text-center lg:mb-14">
          <h2 className="mb-3 font-display text-3xl font-bold md:text-4xl lg:mb-4">
            <span className="text-foreground">{faqSection.titlePrefix}</span>
            <span className="text-gold-gradient">{faqSection.titleAccent}</span>
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed sm:text-base lg:text-lg">
            {faqSection.subtitle}
          </p>
        </ScrollReveal>

        <ul className="mx-auto max-w-3xl space-y-3">
          {faq.map((item, i) => {
            const isOpen = open === i;
            const buttonId = `${baseId}-faq-button-${i}`;
            const panelId = `${baseId}-faq-panel-${i}`;

            return (
              <li key={item.q}>
                <ScrollReveal delayMs={i * 40}>
                  <div className="glass-card overflow-hidden rounded-xl">
                    <button
                      id={buttonId}
                      type="button"
                      className="flex min-h-11 w-full items-center justify-between p-5 text-left md:p-6"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                    >
                      <h3 className="font-accent pr-4 text-sm font-semibold text-foreground md:text-base">
                        {item.q}
                      </h3>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#D4A574] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                        aria-hidden
                      />
                    </button>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      hidden={!isOpen}
                      className="px-5 pb-5 md:px-6 md:pb-6"
                    >
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}