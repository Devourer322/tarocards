"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { DailyCardReading } from "@/components/tarot/DailyCardReading";
import { ApiError } from "@/lib/api/client";
import { fetchPractice } from "@/lib/api/practices";
import { useI18n } from "@/i18n/I18nProvider";
import { getReadingTitle } from "@/lib/practices/reading-titles";
import {
  isTarotDailyResult,
  TAROT_DAILY_READING_ID,
} from "@/lib/practices/results/tarot";
import { readPracticeSummary } from "@/lib/practices/results/common";
import { PRACTICE_TYPE_LABELS, type PublicPractice } from "@/lib/practices/types";

export function HistoryDetailPageClient() {
  const params = useParams<{ id: string }>();
  const practiceRecordId = params.id;
  const router = useRouter();
  const { locale, messages } = useI18n();
  const [practice, setPractice] = useState<PublicPractice | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [replayOpen, setReplayOpen] = useState(false);

  useEffect(() => {
    if (!practiceRecordId) {
      return;
    }

    void fetchPractice(practiceRecordId)
      .then((data) => {
        setPractice(data.practice);

        const canReplay =
          data.practice.practiceId === TAROT_DAILY_READING_ID &&
          isTarotDailyResult(data.practice.result);

        setReplayOpen(canReplay);
      })
      .catch((err: unknown) => {
        if (err instanceof ApiError) {
          if (err.status === 401) {
            setError(messages.history.signInRequired);
            return;
          }

          if (err.status === 404) {
            setError(messages.history.notFound);
            return;
          }
        }

        setError(messages.history.loadError);
      })
      .finally(() => setIsLoading(false));
  }, [
    practiceRecordId,
    messages.history.loadError,
    messages.history.notFound,
    messages.history.signInRequired,
  ]);

  const handleCloseReplay = () => {
    setReplayOpen(false);
    router.push("/profile#history");
  };

  if (isLoading) {
    return (
      <main className="container px-4 pb-12 pt-24 md:pt-28">
        <div className="mx-auto h-40 max-w-sm animate-pulse rounded-2xl bg-white/5" />
      </main>
    );
  }

  if (error || !practice) {
    return (
      <main className="container px-4 pb-12 pt-24 md:pt-28">
        <div className="mx-auto max-w-md text-center">
          <p className="text-muted-foreground">{error ?? messages.history.notFound}</p>
          <Link
            href="/profile#history"
            className="mt-6 inline-block font-display text-xs tracking-widest text-[#D4A574] uppercase"
          >
            ← {messages.history.backToList}
          </Link>
        </div>
      </main>
    );
  }

  const tarotDailyReplay =
    practice.practiceId === TAROT_DAILY_READING_ID &&
    isTarotDailyResult(practice.result)
      ? practice.result
      : null;

  if (tarotDailyReplay) {
    return (
      <DailyCardReading
        open={replayOpen}
        onClose={handleCloseReplay}
        replay={tarotDailyReplay}
      />
    );
  }

  const summary = readPracticeSummary(practice.result);
  const typeLabel = PRACTICE_TYPE_LABELS[practice.type];

  return (
    <main className="container px-4 pb-12 pt-24 md:pt-28">
      <div className="mx-auto max-w-2xl">
        <motion.div
          className="mb-8 text-center"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="font-display text-[10px] tracking-[0.35em] text-[#D4A574]/80 uppercase">
            {typeLabel}
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-wide">
            <span className="text-gold-gradient">
              {getReadingTitle(practice.practiceId, locale)}
            </span>
          </h1>
        </motion.div>

        <motion.div
          className="glass-card rounded-3xl border border-white/10 px-6 py-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="font-display text-[10px] tracking-[0.35em] text-[#D4A574]/80 uppercase">
            {messages.history.savedResult}
          </p>
          <p className="mt-4 whitespace-pre-line text-lg leading-relaxed text-muted-foreground">
            {summary ?? messages.history.summaryMissing}
          </p>
        </motion.div>

        <Link
          href="/profile#history"
          className="mt-8 inline-block font-display text-xs tracking-widest text-[#D4A574] uppercase"
        >
          ← {messages.history.backToList}
        </Link>
      </div>
    </main>
  );
}