"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  practiceReadings,
  practiceTabs,
  type PracticeId,
} from "@/lib/practices";
import { useOverlay } from "@/contexts/overlay-context";

type PracticePickerModalProps = {
  open: boolean;
  initialPractice?: PracticeId;
  onClose: () => void;
  onStart?: (readingId: string) => void;
  onExited?: () => void;
};

const AVAILABLE_READING_IDS = new Set([
  "tarot-daily",
  "tarot-three",
  "tarot-yes-no",
  "tarot-relationship",
  "tarot-celtic",
  "num-daily",
  "num-destiny",
  "num-soul",
  "num-personality",
  "num-compatibility",
  "astro-today",
  "astro-week",
  "astro-month",
  "astro-moon",
  "astro-compatibility",
  "astro-natal",
  "rune-daily",
  "rune-three",
  "rune-question",
]);

function isReadingAvailable(readingId: string) {
  return AVAILABLE_READING_IDS.has(readingId);
}

const DEFAULT_PRACTICE: PracticeId = "tarot";

function resolveActivePractice(practiceId?: PracticeId): PracticeId {
  if (practiceId && practiceId in practiceReadings) {
    return practiceId;
  }

  return DEFAULT_PRACTICE;
}

export function PracticePickerModal({
  open,
  initialPractice,
  onClose,
  onStart,
  onExited,
}: PracticePickerModalProps) {
  const [activePractice, setActivePractice] = useState<PracticeId>(DEFAULT_PRACTICE);
  const [selectedReadingId, setSelectedReadingId] = useState<string | null>(null);
  const { setOverlayOpen } = useOverlay();

  useEffect(() => {
    setOverlayOpen(open);

    return () => {
      setOverlayOpen(false);
    };
  }, [open, setOverlayOpen]);

  useEffect(() => {
    if (!open) {
      return;
    }

    setActivePractice(resolveActivePractice(initialPractice));
    setSelectedReadingId(null);
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, initialPractice, onClose]);

  const readings = practiceReadings[activePractice] ?? practiceReadings[DEFAULT_PRACTICE];
  const selectedReading = readings.find((reading) => reading.id === selectedReadingId);

  const handleReadingClick = (readingId: string) => {
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;

    if (isDesktop && isReadingAvailable(readingId)) {
      onStart?.(readingId);
      onClose();
      return;
    }

    setSelectedReadingId(readingId);
  };

  return (
    <AnimatePresence onExitComplete={onExited}>
      {open && (
        <div className="fixed inset-0 z-[110] md:flex md:items-center md:justify-center md:p-6">
          <motion.button
            type="button"
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            aria-label="Закрыть"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="practice-picker-title"
            className="fixed inset-0 z-10 flex flex-col overflow-hidden mystic-border glow-gold md:relative md:inset-auto md:max-h-[85dvh] md:w-full md:max-w-2xl md:rounded-3xl"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
          >
            <div className="flex justify-center pt-[calc(0.75rem+env(safe-area-inset-top))] pb-1 md:hidden">
              <div className="h-1 w-10 rounded-full bg-gold/30" aria-hidden />
            </div>

            <div className="border-b border-gold/10 px-5 pb-4 pt-2 md:px-6 md:pt-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase md:text-xs md:tracking-[0.4em]">
                    Выбор практики
                  </p>
                  <h2
                    id="practice-picker-title"
                    className="mt-2 font-display text-2xl font-semibold tracking-wide md:text-3xl"
                  >
                    Что хочешь <span className="mystic-gradient-text">узнать?</span>
                  </h2>
                  <p className="mt-2 text-base text-foreground/55 md:text-lg">
                    Расклад, прогноз или послание — выбери направление
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/20 text-gold/70 transition-colors hover:border-gold/40 hover:text-gold"
                  aria-label="Закрыть окно"
                >
                  ✕
                </button>
              </div>

              <div className="mt-5 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {practiceTabs.map((tab) => {
                  const isActive = tab.id === activePractice;

                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setActivePractice(tab.id);
                        setSelectedReadingId(null);
                      }}
                      className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 font-display text-[11px] tracking-widest uppercase transition-all ${
                        isActive
                          ? "border-gold/50 bg-gold/10 text-gold"
                          : "border-gold/15 text-foreground/50 hover:border-gold/30 hover:text-foreground/75"
                      }`}
                    >
                      <span aria-hidden>{tab.symbol}</span>
                      {tab.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="practice-picker-scroll mystic-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4 pr-4 md:px-6 md:pr-5">
              <div className="grid gap-3">
                {readings.map((reading, index) => {
                  const isSelected = reading.id === selectedReadingId;
                  const isAvailable = isReadingAvailable(reading.id);

                  return (
                    <motion.button
                      key={reading.id}
                      type="button"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.04, duration: 0.25 }}
                      onClick={() => handleReadingClick(reading.id)}
                      className={`w-full rounded-2xl border p-4 text-left transition-all ${
                        isSelected
                          ? "border-gold/50 bg-gold/10 glow-gold"
                          : "border-gold/15 bg-purple-deep/20 hover:border-gold/30 hover:bg-purple-deep/35"
                      } ${isAvailable ? "md:cursor-pointer" : ""}`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display text-lg font-semibold tracking-wide text-foreground">
                            {reading.title}
                          </h3>
                          <p className="mt-1 text-base leading-relaxed text-foreground/60">
                            {reading.description}
                          </p>
                        </div>

                        {reading.popular && (
                          <span className="shrink-0 rounded-full border border-gold/25 bg-gold/10 px-2 py-1 font-display text-[9px] tracking-widest text-gold uppercase">
                            Популярное
                          </span>
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {selectedReading && !isReadingAvailable(selectedReading.id) && (
                <p className="mt-4 hidden text-center text-sm text-foreground/40 md:block">
                  Скоро — пока доступны карта дня, три карты, да/нет и на отношения
                </p>
              )}
            </div>

            <div className="border-t border-gold/10 px-5 py-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] md:hidden">
              <button
                type="button"
                disabled={!selectedReading || !isReadingAvailable(selectedReading.id)}
                onClick={() => {
                  if (!selectedReading || !isReadingAvailable(selectedReading.id)) {
                    return;
                  }

                  onStart?.(selectedReading.id);
                  onClose();
                }}
                className={`w-full rounded-full px-6 py-3.5 font-display text-sm tracking-widest uppercase transition-all ${
                  selectedReading && isReadingAvailable(selectedReading.id)
                    ? "bg-gradient-to-r from-gold/90 to-gold-light/90 text-purple-deep glow-gold hover:from-gold hover:to-gold-light"
                    : "border border-gold/35 bg-purple-deep/40 text-gold/85"
                } disabled:cursor-not-allowed`}
              >
                {selectedReading
                  ? isReadingAvailable(selectedReading.id)
                    ? `Начать: ${selectedReading.title}`
                    : "Скоро"
                  : "Выберите практику"}
              </button>
              <p className="mt-3 text-center text-sm text-foreground/40">
                {selectedReading && isReadingAvailable(selectedReading.id)
                  ? "Расклад готов к открытию"
                  : "Скоро — пока доступны расклады таро, кельтский крест, число дня и число судьбы"}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
