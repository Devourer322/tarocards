"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  buildDailyNumberVerdict,
  getDailyNumber,
} from "@/lib/numerology/daily-number";
import { useTypewriter } from "@/hooks/useTypewriter";
import { useAiReadingText } from "@/hooks/useAiReadingText";
import { usePersistPractice } from "@/hooks/usePersistPractice";
import { useOverlay } from "@/contexts/overlay-context";
import { ReadingContinueButton } from "@/components/tarot/ReadingContinueButton";
import { useReadingPreparation } from "@/hooks/useReadingPreparation";
import { ReadingPreparation } from "@/components/reading/ReadingPreparation";
import {
  buildNumDailyResult,
  NUM_DAILY_READING_ID,
} from "@/lib/practices/results/numerology";
import { useReadingScreen } from "@/hooks/useReadingScreen";

type DailyNumberReadingProps = {
  open: boolean;
  onClose: () => void;
};

type Phase = "enter" | "orbit" | "spin" | "lock" | "reveal";

const SPIN_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

export function DailyNumberReading({ open, onClose }: DailyNumberReadingProps) {
  const { screen } = useReadingScreen("num-daily");
  const { setOverlayOpen, setReadingOpen } = useOverlay();
  const [phase, setPhase] = useState<Phase>("enter");
  const [spinValue, setSpinValue] = useState(1);
  const reading = useMemo(() => (open ? getDailyNumber() : null), [open]);

  const staticVerdict = useMemo(
    () => (reading ? buildDailyNumberVerdict(reading) : ""),
    [reading],
  );
  const aiContext = useMemo(() => ({}), []);
  const ai = useAiReadingText({
    readingId: NUM_DAILY_READING_ID,
    active: open && Boolean(reading),
    context: aiContext,
    fallback: staticVerdict,
  });

  const prep = useReadingPreparation({ active: open, dataReady: ai.ready });

  const verdict = ai.text;
  const { displayed, done } = useTypewriter(verdict, phase === "reveal", 26);
  const isComplete = phase === "reveal" && done;

  const buildResult = useCallback(() => {
    if (!reading) {
      return null;
    }

    return buildNumDailyResult(reading, ai.text);
  }, [reading, ai.text]);

  usePersistPractice({
    readingId: NUM_DAILY_READING_ID,
    isComplete,
    buildResult,
    enabled: open,
  });

  useEffect(() => {
    setOverlayOpen(open);
    setReadingOpen(open);

    return () => {
      setOverlayOpen(false);
      setReadingOpen(false);
    };
  }, [open, setOverlayOpen, setReadingOpen]);

  useEffect(() => {
    if (!open) {
      setPhase("enter");
      setSpinValue(1);
      return;
    }

    document.body.style.overflow = "hidden";

    if (!prep.animationStarted) {
      return () => {
        document.body.style.overflow = "";
      };
    }

    const orbitTimer = window.setTimeout(() => setPhase("orbit"), 700);
    const spinTimer = window.setTimeout(() => setPhase("spin"), 2400);
    const lockTimer = window.setTimeout(() => setPhase("lock"), 4300);
    const revealTimer = window.setTimeout(() => setPhase("reveal"), 5100);

    return () => {
      document.body.style.overflow = "";
      window.clearTimeout(orbitTimer);
      window.clearTimeout(spinTimer);
      window.clearTimeout(lockTimer);
      window.clearTimeout(revealTimer);
    };
  }, [open, prep.animationStarted]);

  useEffect(() => {
    if (!open || phase !== "spin" || !reading) {
      return;
    }

    let tick = 0;
    const maxTicks = 18;

    const interval = window.setInterval(() => {
      tick += 1;
      setSpinValue(SPIN_NUMBERS[tick % SPIN_NUMBERS.length]!);

      if (tick >= maxTicks) {
        window.clearInterval(interval);
        setSpinValue(reading.number);
      }
    }, 110);

    return () => window.clearInterval(interval);
  }, [open, phase, reading]);

  useEffect(() => {
    if (phase === "lock" && reading) {
      setSpinValue(reading.number);
    }
  }, [phase, reading]);

  if (!reading) {
    return null;
  }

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
          <div className="mx-auto flex w-full max-w-md flex-1 flex-col">
            <div className="mb-6 md:hidden">
              <p className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase">
                {screen.eyebrow}
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold tracking-wide">
                <span className="mystic-gradient-text">{screen.headline}</span>
              </h2>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center">
              {prep.isPreparing ? (
                <ReadingPreparation
                  practice="numerology"
                  stage={prep.prepStage}
                  waitingForResponse={prep.waitingForResponse}
                />
              ) : (
                <>
                  <motion.p
                    className="mb-6 font-display text-xs tracking-[0.35em] text-gold/60 uppercase"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: phase === "enter" ? 0 : 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    {reading.formattedDate}
                  </motion.p>

                  <div className="relative flex h-64 w-64 items-center justify-center md:h-72 md:w-72">
                    <motion.div
                      className="absolute inset-0 rounded-full border border-gold/15"
                      animate={{
                        scale: phase === "lock" || phase === "reveal" ? [1, 1.08, 1] : 1,
                        opacity: phase === "enter" ? 0.2 : 0.55,
                      }}
                      transition={{
                        scale: { duration: 1.4, repeat: phase === "lock" ? 1 : 0 },
                        opacity: { duration: 0.5 },
                      }}
                    />
                    <motion.div
                      className="absolute inset-3 rounded-full border border-purple-glow/25"
                      animate={{ rotate: phase === "orbit" || phase === "spin" ? 360 : 0 }}
                      transition={{
                        duration: 8,
                        repeat: phase === "orbit" || phase === "spin" ? Infinity : 0,
                        ease: "linear",
                      }}
                    />
                    <motion.div
                      className="absolute inset-8 rounded-full bg-purple-deep/35 glow-gold"
                      animate={{
                        opacity: phase === "enter" ? 0 : 1,
                        scale: phase === "lock" || phase === "reveal" ? 1.04 : 1,
                      }}
                      transition={{ duration: 0.6 }}
                    />

                    <motion.div
                      className="absolute inset-0"
                      animate={{ rotate: phase === "orbit" || phase === "spin" ? 360 : 0 }}
                      transition={{
                        duration: 5,
                        repeat: phase === "orbit" ? Infinity : 0,
                        ease: "linear",
                      }}
                    >
                      {reading.digits.map((digit, index) => (
                        <motion.span
                          key={`${digit}-${index}`}
                          className="absolute left-1/2 top-1/2 font-display text-xl text-gold/75 md:text-2xl"
                          style={{
                            transform: `rotate(${(360 / reading.digits.length) * index}deg) translateY(-118px) rotate(-${(360 / reading.digits.length) * index}deg)`,
                          }}
                          initial={{ opacity: 0, scale: 0.5 }}
                          animate={{
                            opacity: phase === "enter" ? 0 : phase === "lock" || phase === "reveal" ? 0.25 : 1,
                            scale: phase === "enter" ? 0.5 : 1,
                          }}
                          transition={{ delay: index * 0.05, duration: 0.4 }}
                        >
                          {digit}
                        </motion.span>
                      ))}
                    </motion.div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${phase}-${spinValue}`}
                        className="relative z-10 flex flex-col items-center"
                        initial={{ opacity: 0, scale: 0.7, filter: "blur(6px)" }}
                        animate={{
                          opacity: 1,
                          scale: phase === "lock" || phase === "reveal" ? 1.08 : 1,
                          filter: "blur(0px)",
                        }}
                        exit={{ opacity: 0, scale: 0.85, filter: "blur(4px)" }}
                        transition={{ duration: phase === "spin" ? 0.08 : 0.45 }}
                      >
                        <span className="font-display text-7xl font-semibold leading-none mystic-gradient-text md:text-8xl">
                          {phase === "enter" || phase === "orbit" ? "∞" : spinValue}
                        </span>
                        {(phase === "lock" || phase === "reveal") && (
                          <motion.p
                            className="mt-3 text-center font-display text-[10px] tracking-[0.3em] text-gold/70 uppercase"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.15 }}
                          >
                            {reading.title}
                          </motion.p>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <motion.p
                    className="mt-6 text-center font-display text-[10px] tracking-[0.35em] text-foreground/45 uppercase"
                    animate={{ opacity: phase === "spin" ? 1 : 0 }}
                  >
                    {screen.phaseSpin}
                  </motion.p>
                </>
              )}
            </div>

            <motion.div
              className="min-h-[140px] rounded-2xl mystic-border px-5 py-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{
                opacity: phase === "reveal" ? 1 : 0,
                y: phase === "reveal" ? 0 : 16,
              }}
              transition={{ duration: 0.5 }}
            >
              <p className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase">
                {screen.resultLabel}
              </p>
              <p className="mt-3 min-h-[4.5rem] whitespace-pre-line text-lg leading-relaxed text-foreground/80">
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
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
