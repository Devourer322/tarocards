"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RuneStoneVisual } from "@/components/runes/RuneStoneVisual";
import {
  buildDailyRuneVerdict,
  getDailyRune,
  RUNE_CYCLE,
} from "@/lib/runes/daily-rune";
import { RUNES } from "@/lib/runes/runes";
import { useTypewriter } from "@/hooks/useTypewriter";
import { useAiReadingText } from "@/hooks/useAiReadingText";
import { usePersistPractice } from "@/hooks/usePersistPractice";
import { useOverlay } from "@/contexts/overlay-context";
import { ReadingContinueButton } from "@/components/tarot/ReadingContinueButton";
import { useReadingPreparation } from "@/hooks/useReadingPreparation";
import { ReadingPreparation } from "@/components/reading/ReadingPreparation";
import {
  buildRuneDailyResult,
  RUNE_DAILY_READING_ID,
} from "@/lib/practices/results/runes";
import { useReadingScreen } from "@/hooks/useReadingScreen";

type DailyRuneReadingProps = {
  open: boolean;
  onClose: () => void;
};

type Phase = "enter" | "summon" | "cycle" | "lock" | "reveal";

export function DailyRuneReading({ open, onClose }: DailyRuneReadingProps) {
  const { common, screen } = useReadingScreen("rune-daily");
  const { setOverlayOpen, setReadingOpen } = useOverlay();
  const [phase, setPhase] = useState<Phase>("enter");
  const [displaySymbol, setDisplaySymbol] = useState("✦");
  const [displayName, setDisplayName] = useState("");
  const reading = useMemo(() => (open ? getDailyRune() : null), [open]);

  const staticVerdict = useMemo(
    () => (reading ? buildDailyRuneVerdict(reading) : ""),
    [reading],
  );
  const aiContext = useMemo(() => ({}), []);
  const ai = useAiReadingText({
    readingId: RUNE_DAILY_READING_ID,
    active: open && Boolean(reading),
    context: aiContext,
    fallback: staticVerdict,
  });

  const prep = useReadingPreparation({ active: open, dataReady: ai.ready });

  const verdict = ai.text;
  const { displayed, done } = useTypewriter(verdict, phase === "reveal", 24);
  const isComplete = phase === "reveal" && done;

  const buildResult = useCallback(() => {
    if (!reading) {
      return null;
    }

    return buildRuneDailyResult(reading, ai.text);
  }, [reading, ai.text]);

  usePersistPractice({
    readingId: RUNE_DAILY_READING_ID,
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
      setDisplaySymbol("✦");
      setDisplayName("");
      return;
    }

    document.body.style.overflow = "hidden";

    if (!prep.animationStarted) {
      return () => {
        document.body.style.overflow = "";
      };
    }

    const summonTimer = window.setTimeout(() => setPhase("summon"), 700);
    const cycleTimer = window.setTimeout(() => setPhase("cycle"), 1800);
    const lockTimer = window.setTimeout(() => setPhase("lock"), 4200);
    const revealTimer = window.setTimeout(() => setPhase("reveal"), 5000);

    return () => {
      document.body.style.overflow = "";
      window.clearTimeout(summonTimer);
      window.clearTimeout(cycleTimer);
      window.clearTimeout(lockTimer);
      window.clearTimeout(revealTimer);
    };
  }, [open, prep.animationStarted]);

  useEffect(() => {
    if (!open || phase !== "cycle" || !reading) {
      return;
    }

    let tick = 0;
    const maxTicks = 20;

    const interval = window.setInterval(() => {
      tick += 1;
      const sample = RUNE_CYCLE[tick % RUNE_CYCLE.length]!;
      const sampleRune = RUNES[tick % RUNES.length]!;

      setDisplaySymbol(sample);
      setDisplayName(sampleRune.name);

      if (tick >= maxTicks) {
        window.clearInterval(interval);
        setDisplaySymbol(reading.rune.symbol);
        setDisplayName(reading.rune.name);
      }
    }, 110);

    return () => window.clearInterval(interval);
  }, [open, phase, reading]);

  useEffect(() => {
    if ((phase === "lock" || phase === "reveal") && reading) {
      setDisplaySymbol(reading.rune.symbol);
      setDisplayName(reading.rune.name);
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
          <div className="mx-auto flex min-h-0 w-full max-w-lg flex-1 flex-col">
            <div className="mb-5 flex shrink-0 items-center justify-between md:hidden">
              <div>
                <p className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase">
                  {screen.eyebrow}
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold tracking-wide">
                  <span className="mystic-gradient-text">{screen.headline}</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/20 text-gold/70 transition-colors hover:border-gold/40 hover:text-gold"
                aria-label={common.close}
              >
                ✕
              </button>
            </div>

            <div className="scroll-invisible-web min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <div className="pb-2">
                <motion.p
                  className="mb-4 text-center font-display text-[10px] tracking-[0.35em] text-gold/60 uppercase"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: phase === "enter" ? 0 : 1 }}
                >
                  {reading.formattedDate}
                </motion.p>

                {prep.isPreparing ? (
                  <div className="flex min-h-[280px] flex-col items-center justify-center">
                    <ReadingPreparation
                      practice="runes"
                      stage={prep.prepStage}
                      waitingForResponse={prep.waitingForResponse}
                    />
                  </div>
                ) : (
                  <>
                    <RuneStoneVisual
                      seed={reading.formattedDate}
                      phase={phase}
                      displaySymbol={displaySymbol}
                      displayName={displayName}
                      stoneId="daily"
                    />

                    <motion.p
                      className="mt-4 text-center font-display text-[10px] tracking-[0.35em] text-foreground/45 uppercase"
                      animate={{ opacity: phase === "summon" || phase === "cycle" ? 1 : 0 }}
                    >
                      {phase === "summon" && screen.phaseSummon}
                      {phase === "cycle" && screen.phaseCycle}
                    </motion.p>
                  </>
                )}

                <motion.div
                  className="mt-4 min-h-[160px] rounded-2xl mystic-border px-5 py-4"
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
                  <p className="mt-3 min-h-[5rem] whitespace-pre-line text-base leading-relaxed text-foreground/80 md:text-lg">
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
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
