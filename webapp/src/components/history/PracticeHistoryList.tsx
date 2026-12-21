"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ApiError } from "@/lib/api/client";
import { fetchPractices } from "@/lib/api/practices";
import { useI18n } from "@/i18n/I18nProvider";
import { getReadingTitle } from "@/lib/practices/reading-titles";
import { readPracticeSummary } from "@/lib/practices/results/common";
import { PRACTICE_TYPE_LABELS, type PublicPractice } from "@/lib/practices/types";

function formatPracticeDate(iso: string, locale: string): string {
  return new Intl.DateTimeFormat(locale === "ru" ? "ru-RU" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function PracticeHistoryList() {
  const { locale, messages } = useI18n();
  const [practices, setPractices] = useState<PublicPractice[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void fetchPractices()
      .then((data) => setPractices(data.practices))
      .catch((err: unknown) => {
        if (err instanceof ApiError && err.status === 401) {
          setError(messages.history.signInRequired);
          return;
        }

        setError(messages.history.loadError);
      })
      .finally(() => setIsLoading(false));
  }, [messages.history.loadError, messages.history.signInRequired]);

  if (isLoading) {
    return <div className="mx-auto h-40 max-w-sm animate-pulse rounded-2xl bg-white/5" />;
  }

  if (error) {
    return (
      <motion.div
        className="glass-card rounded-2xl border border-white/10 px-6 py-12 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <p className="text-muted-foreground">{error}</p>
      </motion.div>
    );
  }

  if (practices.length === 0) {
    return (
      <motion.div
        className="glass-card flex flex-col items-center rounded-2xl border border-white/10 px-6 py-16 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span className="font-display text-5xl text-[#D4A574]/30">☽</span>
        <p className="mt-6 font-display text-lg tracking-wide">{messages.history.emptyTitle}</p>
        <p className="text-muted-foreground mt-2 max-w-xs text-base">{messages.history.emptyBody}</p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-3">
      {practices.map((practice, index) => {
        const summary = readPracticeSummary(practice.result);
        const typeLabel = PRACTICE_TYPE_LABELS[practice.type];

        return (
          <motion.div
            key={practice.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.4 }}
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
  );
}