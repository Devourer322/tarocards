"use client";

import { useI18n } from "@/i18n/I18nProvider";

export function StatsStrip() {
  const { messages } = useI18n();
  const stats = messages.landing.stats;

  return (
    <section className="border-y border-white/[0.06] bg-white/[0.02] py-8">
      <div className="container">
        <ul className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((stat) => (
            <li key={stat.label} className="text-center">
              <p className="text-gold-gradient font-display text-2xl font-bold md:text-3xl">
                {stat.value}
              </p>
              <p className="text-muted-foreground mt-1 text-xs font-medium uppercase tracking-wider md:text-sm">
                {stat.label}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}