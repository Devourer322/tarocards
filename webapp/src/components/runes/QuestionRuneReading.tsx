"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RuneStoneVisual } from "@/components/runes/RuneStoneVisual";
import {
  buildQuestionRuneVerdict,
  performQuestionRuneReading,
  type QuestionRuneResult,
} from "@/lib/runes/question-rune";
import { RUNE_CYCLE } from "@/lib/runes/daily-rune";
import { RUNES } from "@/lib/runes/runes";
import { useTypewriter } from "@/hooks/useTypewriter";
import { useAiReadingText } from "@/hooks/useAiReadingText";
import { usePersistPractice } from "@/hooks/usePersistPractice";
import { useOverlay } from "@/contexts/overlay-context";
import { ReadingContinueButton } from "@/components/tarot/ReadingContinueButton";
import {
  buildRuneQuestionResult,
  RUNE_QUESTION_READING_ID,
} from "@/lib/practices/results/runes";
import { useReadingScreen } from "@/hooks/useReadingScreen";
import { useReadingPreparation } from "@/hooks/useReadingPreparation";
import { ReadingPreparation } from "@/components/reading/ReadingPreparation";

type QuestionRuneReadingProps = {
  open: boolean;
  onClose: () => void;
};

type Step = "question" | "reading";
type Phase = "enter" | "summon" | "cycle" | "lock" | "reveal";

const MIN_QUESTION_LENGTH = 5;
const MAX_QUESTION_LENGTH = 200;

export function QuestionRuneReading({ open, onClose }: QuestionRuneReadingProps) {
  const { common, screen } = useReadingScreen("rune-question");
  const { setOverlayOpen, setReadingOpen } = useOverlay();
  const [step, setStep] = useState<Step>("question");
  const [question, setQuestion] = useState("");
  const [reading, setReading] = useState<QuestionRuneResult | null>(null);
  const [phase, setPhase] = useState<Phase>("enter");
  const [displaySymbol, setDisplaySymbol] = useState("✦");
  const [displayName, setDisplayName] = useState("");

  const staticVerdict = useMemo(
    () => (reading ? buildQuestionRuneVerdict(reading) : ""),
    [reading],
  );
  const aiContext = useMemo(
    () =>
      reading
        ? { question: reading.question, runeId: reading.rune.id }
        : {},
    [reading],
  );
  const ai = useAiReadingText({
    readingId: RUNE_QUESTION_READING_ID,
    active: open && step === "reading" && Boolean(reading),
    context: aiContext,
    fallback: staticVerdict,
  });

  const prep = useReadingPreparation({
    active: open && step === "reading" && Boolean(reading),
    dataReady: ai.ready,
  });

  const verdict = ai.text;
  const { displayed, done } = useTypewriter(verdict, phase === "reveal", 24);
  const isComplete = phase === "reveal" && done;

  const buildResult = useCallback(() => {
    if (!reading) {
      return null;
    }

    return buildRuneQuestionResult(reading, ai.text);
  }, [reading, ai.text]);

  usePersistPractice({
    readingId: RUNE_QUESTION_READING_ID,
    isComplete,
    buildResult,
    enabled: open && step === "reading",
  });

  const trimmedQuestion = question.trim();
  const canSubmit =
    trimmedQuestion.length >= MIN_QUESTION_LENGTH &&
    trimmedQuestion.length <= MAX_QUESTION_LENGTH;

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
      setStep("question");
      setQuestion("");
      setReading(null);
      setPhase("enter");
      setDisplaySymbol("✦");
      setDisplayName("");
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

    setPhase("enter");
    setDisplaySymbol("✦");
    setDisplayName("");

    const summonTimer = window.setTimeout(() => setPhase("summon"), 700);
    const cycleTimer = window.setTimeout(() => setPhase("cycle"), 1800);
    const lockTimer = window.setTimeout(() => setPhase("lock"), 4200);
    const revealTimer = window.setTimeout(() => setPhase("reveal"), 5000);

    return () => {
      window.clearTimeout(summonTimer);
      window.clearTimeout(cycleTimer);
      window.clearTimeout(lockTimer);
      window.clearTimeout(revealTimer);
    };
  }, [open, step, reading, prep.animationStarted]);

  useEffect(() => {
    if (!open || step !== "reading" || phase !== "cycle" || !reading) {
      return;
    }

    let tick = 0;
    const maxTicks = 20;

    const interval = window.setInterval(() => {
      tick += 1;
      const sampleRune = RUNES[tick % RUNES.length]!;

      setDisplaySymbol(RUNE_CYCLE[tick % RUNE_CYCLE.length]!);
      setDisplayName(sampleRune.name);

      if (tick >= maxTicks) {
        window.clearInterval(interval);
        setDisplaySymbol(reading.rune.symbol);
        setDisplayName(reading.rune.name);
      }
    }, 110);

    return () => window.clearInterval(interval);
  }, [open, step, phase, reading]);

  useEffect(() => {
    if ((phase === "lock" || phase === "reveal") && reading) {
      setDisplaySymbol(reading.rune.symbol);
      setDisplayName(reading.rune.name);
    }
  }, [phase, reading]);

  const handleSubmitQuestion = () => {
    if (!canSubmit) {
      return;
    }

    setReading(performQuestionRuneReading(trimmedQuestion));
    setStep("reading");
  };

  const handleBackToQuestion = () => {
    setStep("question");
    setReading(null);
    setPhase("enter");
    setDisplaySymbol("✦");
    setDisplayName("");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[110] flex flex-col overflow-hidden bg-background px-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-[calc(1rem+env(safe-area-inset-top))] md:px-5 md:pt-24"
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
                  <span className="mystic-gradient-text">
                    {step === "question" ? screen.headlineStepA : screen.headlineStepB}
                  </span>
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

            {step === "question" ? (
              <div className="flex flex-1 flex-col justify-center">
                <label
                  htmlFor="rune-question"
                  className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase"
                >
                  {common.yourQuestion}
                </label>
                <textarea
                  id="rune-question"
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                  placeholder={screen.questionPlaceholder}
                  maxLength={MAX_QUESTION_LENGTH}
                  rows={4}
                  className="mt-3 w-full resize-none rounded-2xl mystic-border bg-purple-deep/30 px-4 py-4 text-base leading-relaxed text-foreground placeholder:text-foreground/35 focus:border-gold/40 focus:outline-none"
                />
                <p className="mt-2 text-right text-xs text-foreground/40">
                  {trimmedQuestion.length}/{MAX_QUESTION_LENGTH}
                </p>

                <button
                  type="button"
                  disabled={!canSubmit}
                  onClick={handleSubmitQuestion}
                  className={`mt-6 w-full rounded-full px-6 py-3.5 font-display text-sm tracking-widest uppercase transition-all ${
                    canSubmit
                      ? "bg-gradient-to-r from-gold/90 to-gold-light/90 text-purple-deep glow-gold hover:from-gold hover:to-gold-light"
                      : "cursor-not-allowed border border-gold/35 bg-purple-deep/40 text-gold/50"
                  }`}
                >
                  {screen.submit}
                </button>
              </div>
            ) : (
              reading && (
                <div className="scroll-invisible-web min-h-0 flex-1 overflow-y-auto overscroll-contain">
                  <div className="pb-2">
                    <div className="mb-4 rounded-2xl mystic-border px-4 py-3">
                      <p className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase">
                        {common.yourQuestion}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-foreground/75 md:text-base">
                        {reading.question}
                      </p>
                    </div>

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
                          seed={reading.question}
                          phase={phase}
                          displaySymbol={displaySymbol}
                          displayName={displayName}
                          stoneId="question"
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
                      className="mt-4 min-h-[160px] rounded-2xl mystic-border px-4 py-4 md:px-5"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{
                        opacity: phase === "reveal" ? 1 : 0,
                        y: phase === "reveal" ? 0 : 16,
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      <p className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase">
                        {common.interpretation}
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

                    <button
                      type="button"
                      onClick={handleBackToQuestion}
                      className="mt-4 w-full rounded-full border border-gold/25 px-6 py-3 font-display text-xs tracking-widest text-gold/75 uppercase transition-colors hover:border-gold/45 hover:text-gold md:hidden"
                    >
                      {screen.newSpread}
                    </button>
                  </div>
                </div>
              )
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
