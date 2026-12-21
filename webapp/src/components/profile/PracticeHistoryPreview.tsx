"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { PublicPractice } from "@/lib/practices/types";
import { PRACTICE_TYPE_LABELS } from "@/lib/practices/types";
import { getReadingTitle } from "@/lib/practices";
import { readPracticeSummary } from "@/lib/practices/results/common";
import { useI18n } from "@/i18n/I18nProvider";

const PREVIEW_LIMIT = 5;

type PracticeHistoryPreviewProps = {
  practices: PublicPractice[];
  isLoading: boolean;
  error: string | null;
};

function formatPracticeDate(iso: string, locale: string): string {
  return new Intl.DateTimeFormat(locale === "ru" ? "ru-RU" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function PracticeHistoryPreview({ practices, isLoading, error }: PracticeHistoryPreviewProps) {
  const { locale, messages } = useI18n();
  const preview = practices.slice(0, PREVIEW_LIMIT);

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-display text-xs tracking-[0.35em] text-[#D4A574]/80 uppercase">
            {messages.history.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-wide">
            <span className="text-gold-gradient">{messages.profile.recentHistory}</span>
          </h2>
        </div>
        {practices.length > 0 && (
          <Link
            href="/history"
            className="font-display text-sm tracking-wide text-[#D4A574] transition hover:text-[#D4A574]/80"
          >
            {messages.profile.viewAllHistory} →
          </Link>
        )}
      </div>

      {isLoading ? (
        <div className="h-40 animate-pulse rounded-2xl bg-white/5" />
      ) : error ? (
        <div className="glass-card rounded-2xl border border-white/10 px-6 py-12 text-center">
          <p className="text-muted-foreground">{error}</p>
        </div>
      ) : preview.length === 0 ? (
        <div className="glass-card flex flex-col items-center rounded-2xl border border-white/10 px-6 py-14 text-center">
          <span className="font-display text-5xl text-[#D4A574]/30">☽</span>
          <p className="mt-6 font-display text-lg tracking-wide">{messages.history.emptyTitle}</p>
          <p className="text-muted-foreground mt-2 max-w-xs text-base">{messages.history.emptyBody}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {preview.map((practice, index) => {
            const summary = readPracticeSummary(practice.result);
            const typeLabel = PRACTICE_TYPE_LABELS[practice.type];

            return (
              <motion.div
                key={practice.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
              >
                <Link
                  href={`/history/${practice.id}`}
                  className="glass-card block rounded-2xl border border-white/10 px-5 py-4 transition hover:border-[#D4A574]/30 hover:bg-white/[0.04]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-display text-[10px] tracking-[0.3em] text-[#D4A574]/70 uppercase">
                        {typeLabel}
                      </p>
                      <p className="mt-1 font-display text-lg tracking-wide">
                        {getReadingTitle(practice.practiceId, locale)}
                      </p>
                      <p className="text-muted-foreground mt-2 text-sm">
                        {formatPracticeDate(practice.createdAt, locale)}
                      </p>
                      {summary && (
                        <p className="text-muted-foreground mt-3 line-clamp-2 text-sm leading-relaxed">
                          {summary}
                        </p>
                      )}
                    </div>
                    <span className="font-display text-sm text-[#D4A574]/80">→</span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      )}
    </motion.section>
  );
}