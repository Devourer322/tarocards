"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { DailyCardReading } from "@/components/tarot/DailyCardReading";
import type { PublicPractice } from "@/lib/practices/types";
import {
  isTarotDailyResult,
  TAROT_DAILY_READING_ID,
} from "@/lib/practices/results/tarot";
import { readPracticeSummary } from "@/lib/practices/results/common";
import { getReadingTitle } from "@/lib/practices";
import { PRACTICE_TYPE_LABELS } from "@/lib/practices/types";

export default function HistoryDetailPageClient() {
  const params = useParams<{ id: string }>();
  const practiceId = params.id;
  const router = useRouter();
  const [practice, setPractice] = useState<PublicPractice | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [replayOpen, setReplayOpen] = useState(false);

  useEffect(() => {
    if (!practiceId) {
      return;
    }

    void (async () => {
      try {
        const response = await fetch(`/api/practices/${practiceId}`, {
          credentials: "include",
        });

        if (response.status === 401) {
          setError("Войди в аккаунт, чтобы открыть расклад");
          return;
        }

        if (response.status === 404) {
          setError("Расклад не найден");
          return;
        }

        if (!response.ok) {
          setError("Не удалось загрузить расклад");
          return;
        }

        const data = (await response.json()) as { practice: PublicPractice };
        setPractice(data.practice);

        const canReplay =
          data.practice.practiceId === TAROT_DAILY_READING_ID &&
          isTarotDailyResult(data.practice.result);

        setReplayOpen(canReplay);
      } catch {
        setError("Не удалось загрузить расклад");
      } finally {
        setIsLoading(false);
      }
    })();
  }, [practiceId]);

  const handleCloseReplay = () => {
    setReplayOpen(false);
    router.push("/history");
  };

  if (isLoading) {
    return (
      <main className="px-6 pt-16 pb-12 md:pt-28">
        <div className="mx-auto h-40 max-w-sm animate-pulse rounded-2xl bg-gold/10" />
      </main>
    );
  }

  if (error || !practice) {
    return (
      <main className="px-6 pt-16 pb-12 md:pt-28">
        <div className="mx-auto max-w-md text-center">
          <p className="text-foreground/65">{error ?? "Расклад не найден"}</p>
          <Link
            href="/history"
            className="mt-6 inline-block font-display text-xs tracking-widest text-gold uppercase"
          >
            ← К истории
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

  if (!tarotDailyReplay) {
    const summary = readPracticeSummary(practice.result);

    return (
      <main className="px-6 pt-16 pb-12 md:pt-28">
        <div className="mx-auto max-w-2xl">
          <motion.div
            className="mb-8 text-center"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase">
              {PRACTICE_TYPE_LABELS[practice.type]}
            </p>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-wide">
              <span className="mystic-gradient-text">
                {getReadingTitle(practice.practiceId)}
              </span>
            </h1>
          </motion.div>

          <motion.div
            className="mystic-border rounded-3xl px-6 py-8"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase">
              Сохранённый результат
            </p>
            <p className="mt-4 whitespace-pre-line text-lg leading-relaxed text-foreground/80">
              {summary ?? "Толкование сохранено, но текст недоступен."}
            </p>
          </motion.div>

          <Link
            href="/history"
            className="mt-8 inline-block font-display text-xs tracking-widest text-gold uppercase"
          >
            ← К истории
          </Link>
        </div>
      </main>
    );
  }

  return (
    <>
      <main className="hidden px-6 pt-16 pb-12 md:block md:pt-28">
        <motion.div
          className="mx-auto max-w-md text-center"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="font-display text-xs tracking-[0.35em] text-gold/70 uppercase">
            История · {getReadingTitle(practice.practiceId)}
          </p>
        </motion.div>
      </main>

      <DailyCardReading
        open={replayOpen}
        onClose={handleCloseReplay}
        replay={tarotDailyReplay}
      />
    </>
  );
}