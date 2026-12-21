"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ConstellationVisual } from "@/components/astrology/ConstellationVisual";
import {
  buildMonthForecastVerdict,
  getMonthForecastFromInput,
  isValidBirthDateInput,
  type MonthForecastResult,
} from "@/lib/astrology/month-forecast";
import { useTypewriter } from "@/hooks/useTypewriter";
import { useAiReadingText } from "@/hooks/useAiReadingText";
import { usePersistPractice } from "@/hooks/usePersistPractice";
import { useOverlay } from "@/contexts/overlay-context";
import { ReadingContinueButton } from "@/components/tarot/ReadingContinueButton";
import { useReadingPreparation } from "@/hooks/useReadingPreparation";
import { ReadingPreparation } from "@/components/reading/ReadingPreparation";
import {
  ASTRO_MONTH_READING_ID,
  buildAstroMonthResult,
} from "@/lib/practices/results/astrology";

type MonthForecastReadingProps = {
  open: boolean;
  onClose: () => void;
};

type Step = "birthdate" | "reading";
type Phase = "scatter" | "gather" | "connect" | "reveal";

export function MonthForecastReading({ open, onClose }: MonthForecastReadingProps) {
  const { setOverlayOpen, setReadingOpen } = useOverlay();
  const [step, setStep] = useState<Step>("birthdate");
  const [birthDateInput, setBirthDateInput] = useState("");
  const [reading, setReading] = useState<MonthForecastResult | null>(null);
  const [phase, setPhase] = useState<Phase>("scatter");

  const staticVerdict = useMemo(
    () => (reading ? buildMonthForecastVerdict(reading) : ""),
    [reading],
  );
  const aiContext = useMemo(
    () => ({ birthDate: birthDateInput }),
    [birthDateInput],
  );
  const ai = useAiReadingText({
    readingId: ASTRO_MONTH_READING_ID,
    active: open && step === "reading" && Boolean(reading),
    context: aiContext,
    fallback: staticVerdict,
  });

  const prep = useReadingPreparation({
    active: open && step === "reading" && Boolean(reading),
    dataReady: ai.ready,
  });

  const verdict = ai.text;
  const { displayed, done } = useTypewriter(verdict, phase === "reveal", 16);
  const isComplete = phase === "reveal" && done;

  const buildResult = useCallback(() => {
    if (!reading) {
      return null;
    }

    return buildAstroMonthResult(reading, ai.text);
  }, [reading, ai.text]);

  usePersistPractice({
    readingId: ASTRO_MONTH_READING_ID,
    isComplete,
    buildResult,
    enabled: open && step === "reading",
  });

  const canSubmit = isValidBirthDateInput(birthDateInput);
  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    setOverlayOpen(open);

    return () => {
      setOverlayOpen(false);
    };
  }, [open, setOverlayOpen]);

  useEffect(() => {
    setReadingOpen(open && step === "reading");

    return () => {
      setReadingOpen(false);
    };
  }, [open, step, setReadingOpen]);

  useEffect(() => {
    if (!open) {
      setStep("birthdate");
      setBirthDateInput("");
      setReading(null);
      setPhase("scatter");
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open || step !== "reading" || !reading || !prep.animationStarted) {
      return;
    }

    setPhase("scatter");

    const gatherTimer = window.setTimeout(() => setPhase("gather"), 900);
    const connectTimer = window.setTimeout(() => setPhase("connect"), 2300);
    const revealTimer = window.setTimeout(() => setPhase("reveal"), 3600);

    return () => {
      window.clearTimeout(gatherTimer);
      window.clearTimeout(connectTimer);
      window.clearTimeout(revealTimer);
    };
  }, [open, step, reading, prep.animationStarted]);

  const handleSubmitBirthDate = () => {
    const result = getMonthForecastFromInput(birthDateInput);

    if (!result) {
      return;
    }

    setReading(result);
    setStep("reading");
  };

  const handleBackToBirthDate = () => {
    setStep("birthdate");
    setReading(null);
    setPhase("scatter");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[110] flex flex-col overflow-hidden bg-background px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-[calc(1rem+env(safe-area-inset-top))] md:pt-24"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="mx-auto flex min-h-0 w-full max-w-lg flex-1 flex-col">
            <div className="mb-5 flex shrink-0 items-center justify-between md:hidden">
              <div>
                <p className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase">
                  Астрология · Прогноз на месяц
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold tracking-wide">
                  <span className="mystic-gradient-text">
                    {step === "birthdate" ? "Твоя дата" : "Твой месяц"}
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/20 text-gold/70 transition-colors hover:border-gold/40 hover:text-gold md:hidden"
                aria-label="Закрыть"
              >
                ✕
              </button>
            </div>

            <div className="scroll-invisible-web min-h-0 flex-1 overflow-y-auto overscroll-contain">
              {step === "birthdate" ? (
                <div className="flex min-h-full flex-col justify-center py-2">
                  <label
                    htmlFor="astro-month-birthdate"
                    className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase"
                  >
                    Дата рождения
                  </label>
                  <input
                    id="astro-month-birthdate"
                    type="date"
                    value={birthDateInput}
                    max={today}
                    min="1900-01-01"
                    onChange={(event) => setBirthDateInput(event.target.value)}
                    className="mt-3 w-full rounded-2xl mystic-border bg-purple-deep/30 px-4 py-4 font-body text-base text-foreground focus:border-gold/40 focus:outline-none [color-scheme:dark]"
                  />
                  <p className="mt-2 text-sm text-foreground/45">
                    Определим твой знак — звёзды соберут созвездие и покажут
                    обзор текущего месяца: работа, любовь и энергия.
                  </p>

                  <button
                    type="button"
                    disabled={!canSubmit}
                    onClick={handleSubmitBirthDate}
                    className={`mt-6 w-full rounded-full px-6 py-3.5 font-display text-sm tracking-widest uppercase transition-all ${
                      canSubmit
                        ? "bg-gradient-to-r from-gold/90 to-gold-light/90 text-purple-deep glow-gold hover:from-gold hover:to-gold-light"
                        : "cursor-not-allowed border border-gold/35 bg-purple-deep/40 text-gold/50"
                    }`}
                  >
                    Узнать прогноз
                  </button>
                </div>
              ) : (
                reading && (
                  <div className="pb-2">
                    <motion.p
                      className="mb-4 text-center font-display text-[10px] tracking-[0.35em] text-gold/60 uppercase"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: phase === "scatter" ? 0 : 1 }}
                    >
                      {reading.monthLabel} · {reading.monthRange}
                    </motion.p>

                    {prep.isPreparing ? (
                      <div className="flex min-h-[280px] flex-col items-center justify-center">
                        <ReadingPreparation
                          practice="astrology"
                          stage={prep.prepStage}
                          waitingForResponse={prep.waitingForResponse}
                        />
                      </div>
                    ) : (
                      <>
                        <ConstellationVisual sign={reading.sign} phase={phase} />

                        <motion.p
                          className="mt-4 text-center font-display text-[10px] tracking-[0.35em] text-foreground/45 uppercase"
                          animate={{ opacity: phase === "gather" || phase === "connect" ? 1 : 0 }}
                        >
                          {phase === "gather" && "Звёзды находят своё место…"}
                          {phase === "connect" && "Месяц складывается…"}
                        </motion.p>
                      </>
                    )}

                    <motion.div
                      className="mt-4 min-h-[180px] rounded-2xl mystic-border px-5 py-4"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{
                        opacity: phase === "reveal" ? 1 : 0,
                        y: phase === "reveal" ? 0 : 16,
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      <p className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase">
                        {reading.headline}
                      </p>
                      <p className="mt-3 min-h-[6rem] whitespace-pre-line text-base leading-relaxed text-foreground/80 md:text-lg">
                        {displayed}
                        {phase === "reveal" && !done && (
                          <span className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-gold/80 align-middle" />
                        )}
                      </p>
                    </motion.div>

                    <ReadingContinueButton
                      show={phase === "reveal" && done}
                      onContinue={onClose}
                    />

                    <button
                      type="button"
                      onClick={handleBackToBirthDate}
                      className="mt-4 w-full rounded-full border border-gold/25 px-6 py-3 font-display text-xs tracking-widest text-gold/75 uppercase transition-colors hover:border-gold/45 hover:text-gold md:hidden"
                    >
                      Другая дата
                    </button>
                  </div>
                )
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
