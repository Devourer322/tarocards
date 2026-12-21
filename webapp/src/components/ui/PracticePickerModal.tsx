"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, X } from "lucide-react";
import {
  getPracticeReadings,
  getPracticeTabs,
  type PracticeId,
} from "@/lib/practices";
import { isImplementedReadingId } from "@/lib/practices/implemented-readings";
import { useOverlay } from "@/contexts/overlay-context";
import { useI18n } from "@/i18n/I18nProvider";
import { useUserStore } from "@/store/user";

type PracticePickerModalProps = {
  open: boolean;
  initialPractice?: PracticeId;
  onClose: () => void;
  onStart?: (readingId: string) => void;
  onExited?: () => void;
};

function isReadingAvailable(readingId: string) {
  return isImplementedReadingId(readingId);
}

const DEFAULT_PRACTICE: PracticeId = "tarot";

function resolveActivePractice(
  practiceId: PracticeId | undefined,
  practiceReadings: ReturnType<typeof getPracticeReadings>,
): PracticeId {
  if (practiceId && practiceId in practiceReadings) {
    return practiceId;
  }

  return DEFAULT_PRACTICE;
}

function useIsMobileViewport() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return isMobile;
}

export function PracticePickerModal({
  open,
  initialPractice,
  onClose,
  onStart,
  onExited,
}: PracticePickerModalProps) {
  const { locale, messages } = useI18n();
  const isMobile = useIsMobileViewport();
  const requestDirectReading = useUserStore((state) => state.requestDirectReading);
  const copy = messages.landing.practicePicker;
  const practiceReadings = useMemo(() => getPracticeReadings(locale), [locale]);
  const practiceTabs = useMemo(() => getPracticeTabs(locale), [locale]);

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

    setActivePractice(resolveActivePractice(initialPractice, practiceReadings));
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
  }, [open, initialPractice, onClose, practiceReadings]);

  const readings = practiceReadings[activePractice] ?? practiceReadings[DEFAULT_PRACTICE];
  const selectedReading = readings.find((reading) => reading.id === selectedReadingId);

  const handleReadingClick = (readingId: string) => {
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;

    if (isDesktop && isReadingAvailable(readingId)) {
      requestDirectReading(readingId, activePractice);
      onClose();
      return;
    }

    setSelectedReadingId(readingId);
  };

  const sheetMotion = isMobile
    ? {
        initial: { y: "100%" },
        animate: { y: 0 },
        exit: { y: "100%" },
        transition: { type: "spring" as const, damping: 32, stiffness: 320 },
      }
    : {
        initial: { opacity: 0, y: 28, scale: 0.96 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 20, scale: 0.98 },
        transition: { duration: 0.35 },
      };

  return (
    <AnimatePresence onExitComplete={onExited}>
      {open && (
        <div className="fixed inset-0 z-[110] md:flex md:items-center md:justify-center md:p-6 lg:p-10">
          <motion.button
            type="button"
            className="absolute inset-0 bg-[#050010]/85 backdrop-blur-md"
            aria-label={copy.close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="practice-picker-title"
            className="glass-card fixed inset-0 z-10 flex flex-col overflow-hidden border-[#D4A574]/25 bg-[#0a0118]/95 shadow-2xl shadow-[#D4A574]/10 md:relative md:inset-auto md:max-h-[min(90dvh,52rem)] md:w-full md:max-w-5xl md:rounded-3xl md:border lg:max-w-6xl"
            {...sheetMotion}
          >
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-[#D4A574]/10 blur-3xl md:h-72 md:w-72"
              aria-hidden
            />

            <div className="flex justify-center pt-[calc(0.75rem+env(safe-area-inset-top))] pb-1 md:hidden">
              <div className="h-1 w-12 rounded-full bg-[#D4A574]/35" aria-hidden />
            </div>

            <motion.div
              className="glass-card relative border-0 border-b border-[#D4A574]/15 bg-transparent px-5 pb-5 pt-2 backdrop-blur-none md:px-10 md:pb-6 md:pt-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.05 }}
            >
              <motion.div
                className="flex items-start justify-between gap-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 }}
              >
                <div className="max-w-2xl">
                  <p className="font-display text-[10px] tracking-[0.4em] text-[#D4A574]/80 uppercase md:text-xs">
                    {copy.eyebrow}
                  </p>
                  <h2
                    id="practice-picker-title"
                    className="mt-3 font-display text-2xl font-semibold leading-tight tracking-wide md:text-4xl"
                  >
                    {copy.title}
                    <span className="text-gold-gradient">{copy.titleAccent}</span>
                  </h2>
                  <p className="text-muted-foreground mt-3 max-w-xl text-base md:text-lg">
                    {copy.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="btn-ghost flex h-11 w-11 shrink-0 items-center justify-center rounded-full p-0"
                  aria-label={copy.closeDialog}
                >
                  <X className="size-5 text-[#D4A574]" aria-hidden />
                </button>
              </motion.div>

              <motion.div
                className="mt-6 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] md:mt-8 md:gap-3 [&::-webkit-scrollbar]:hidden"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 }}
              >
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
                      className={`flex shrink-0 items-center gap-2.5 rounded-full border px-5 py-2.5 font-display text-xs tracking-[0.2em] uppercase transition-all md:px-6 md:py-3 md:text-sm ${
                        isActive
                          ? "border-[#D4A574]/50 bg-[#D4A574]/15 text-[#E8C99A] shadow-md shadow-[#D4A574]/10"
                          : "border-white/10 bg-white/[0.03] text-muted-foreground hover:border-[#D4A574]/30 hover:text-foreground"
                      }`}
                    >
                      <span className="text-base md:text-lg" aria-hidden>
                        {tab.symbol}
                      </span>
                      {tab.title}
                    </button>
                  );
                })}
              </motion.div>
            </motion.div>

            <div className="practice-picker-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4 md:px-10 md:py-6 md:pr-8">
              <div className="grid gap-3 md:grid-cols-2 md:gap-4">
                {readings.map((reading, index) => {
                  const isSelected = reading.id === selectedReadingId;
                  const isAvailable = isReadingAvailable(reading.id);

                  return (
                    <motion.button
                      key={reading.id}
                      type="button"
                      data-reading-id={reading.id}
                      data-implemented={isAvailable ? "true" : "false"}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 + index * 0.03, duration: 0.28 }}
                      onClick={() => handleReadingClick(reading.id)}
                      className={`group glass-card flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition-all duration-300 md:min-h-[7.5rem] md:p-5 ${
                        isSelected
                          ? "border-[#D4A574]/45 bg-[#D4A574]/10 shadow-lg shadow-[#D4A574]/15 ring-1 ring-[#D4A574]/30"
                          : "border-white/10 hover:-translate-y-0.5 hover:border-[#D4A574]/30 hover:shadow-lg hover:shadow-[#D4A574]/10"
                      } ${isAvailable ? "md:cursor-pointer" : "opacity-75"}`}
                    >
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-display text-lg font-semibold tracking-wide md:text-xl">
                            {reading.title}
                          </h3>
                          {reading.popular && (
                            <span className="shrink-0 rounded-full border border-[#D4A574]/30 bg-[#D4A574]/10 px-2.5 py-1 font-display text-[9px] tracking-widest text-[#D4A574] uppercase">
                              {copy.popular}
                            </span>
                          )}
                        </div>
                        <p className="text-muted-foreground mt-2 line-clamp-3 text-sm leading-relaxed md:text-base">
                          {reading.description}
                        </p>
                      </div>
                      <ChevronRight
                        className={`mt-1 size-5 shrink-0 transition-transform ${
                          isSelected
                            ? "text-[#D4A574]"
                            : "text-[#D4A574]/50 group-hover:translate-x-0.5 group-hover:text-[#D4A574]"
                        }`}
                        aria-hidden
                      />
                    </motion.button>
                  );
                })}
              </div>

              {selectedReading && !isReadingAvailable(selectedReading.id) && (
                <p className="text-muted-foreground mt-6 hidden text-center text-sm md:block">
                  {copy.comingSoonDesktop}
                </p>
              )}
            </div>

            <div className="border-t border-[#D4A574]/15 bg-[#0a0118]/80 px-5 py-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
              <button
                type="button"
                disabled={!selectedReading || !isReadingAvailable(selectedReading.id)}
                onClick={() => {
                  if (!selectedReading || !isReadingAvailable(selectedReading.id)) {
                    return;
                  }

                  requestDirectReading(selectedReading.id, activePractice);
                  onClose();
                }}
                className={`w-full rounded-full px-6 py-3.5 font-display text-sm tracking-widest uppercase transition-all ${
                  selectedReading && isReadingAvailable(selectedReading.id)
                    ? "btn-gold"
                    : "btn-ghost cursor-not-allowed opacity-60"
                }`}
              >
                {selectedReading
                  ? isReadingAvailable(selectedReading.id)
                    ? `${copy.start}: ${selectedReading.title}`
                    : copy.soon
                  : copy.pickPractice}
              </button>
              <p className="text-muted-foreground mt-3 text-center text-sm">
                {selectedReading && isReadingAvailable(selectedReading.id)
                  ? copy.ready
                  : copy.footerSoon}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}