"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { PublicPractice } from "@/lib/practices/types";
import { PRACTICE_TYPE_LABELS } from "@/lib/practices/types";
import { getReadingTitle } from "@/lib/practices";
import { readPracticeSummary } from "@/lib/practices/results/common";

function formatPracticeDate(iso: string): string {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

type PracticeHistoryListProps = {
  detailHrefPrefix?: string;
};

export function PracticeHistoryList({
  detailHrefPrefix = "/history",
}: PracticeHistoryListProps) {
  const [practices, setPractices] = useState<PublicPractice[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void (async () => {
      try {
        const response = await fetch("/api/practices", {
          credentials: "include",
        });

        if (response.status === 401) {
          setPractices([]);
          setError("Войди в аккаунт, чтобы видеть расклады");
          return;
        }

        if (!response.ok) {
          setError("Не удалось загрузить расклады");
          return;
        }

        const data = (await response.json()) as { practices: PublicPractice[] };
        setPractices(data.practices);
      } catch {
        setError("Не удалось загрузить расклады");
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  if (isLoading) {
    return <div className="mx-auto h-40 max-w-sm animate-pulse rounded-2xl bg-gold/10" />;
  }

  if (error) {
    return (
      <motion.div
        className="mystic-border rounded-2xl px-6 py-12 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <p className="text-foreground/65">{error}</p>
      </motion.div>
    );
  }

  if (practices.length === 0) {
    return (
      <motion.div
        className="mystic-border flex flex-col items-center rounded-2xl px-6 py-16 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <span className="font-display text-5xl text-gold/30">☽</span>
        <p className="mt-6 font-display text-lg tracking-wide text-foreground/70">
          Пока пусто
        </p>
        <p className="mt-2 max-w-xs text-base text-foreground/45">
          Сделай первый расклад на главной — он появится здесь
        </p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-3">
            {practices.map((practice, index) => {
              const summary = readPracticeSummary(practice.result);

              return (
              <motion.div
                key={practice.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
              >
                <Link
                  href={`${detailHrefPrefix}/${practice.id}`}
                  className="mystic-border block rounded-2xl px-5 py-4 transition-colors hover:border-gold/35 hover:bg-gold/5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-display text-[10px] tracking-[0.3em] text-gold/65 uppercase">
                        {PRACTICE_TYPE_LABELS[practice.type]}
                      </p>
                      <p className="mt-1 font-display text-lg tracking-wide text-foreground/90">
                        {getReadingTitle(practice.practiceId)}
                      </p>
                      <p className="mt-2 text-sm text-foreground/45">
                        {formatPracticeDate(practice.createdAt)}
                      </p>
                      {summary && (
                        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-foreground/55">
                          {summary}
                        </p>
                      )}
                    </div>
                    <span className="font-display text-sm text-gold/70">→</span>
                  </div>
                </Link>
              </motion.div>
              );
            })}
    </div>
  );
}
