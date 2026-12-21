"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  buildSignCompatibilityVerdict,
  isValidSignCoupleInput,
  performSignCompatibilityReading,
  type SignCompatibilityResult,
} from "@/lib/astrology/sign-compatibility";
import { getElementLabel } from "@/lib/astrology/zodiac";
import { useTypewriter } from "@/hooks/useTypewriter";
import { useAiReadingText } from "@/hooks/useAiReadingText";
import { usePersistPractice } from "@/hooks/usePersistPractice";
import { useOverlay } from "@/contexts/overlay-context";
import { ReadingContinueButton } from "@/components/tarot/ReadingContinueButton";
import {
  ASTRO_COMPATIBILITY_READING_ID,
  buildAstroCompatibilityResult,
} from "@/lib/practices/results/astrology";
import { useReadingScreen } from "@/hooks/useReadingScreen";
import { useReadingPreparation } from "@/hooks/useReadingPreparation";
import { ReadingPreparation } from "@/components/reading/ReadingPreparation";

type SignCompatibilityReadingProps = {
  open: boolean;
  onClose: () => void;
};

type Step = "couple" | "reading";
type Phase = "enter" | "align" | "resonate" | "reveal";

type HarmonyVisualProps = {
  reading: SignCompatibilityResult;
  phase: Phase;
  animatedScore: number;
};

function HarmonyVisual({ reading, phase, animatedScore }: HarmonyVisualProps) {
  const formed = phase === "resonate" || phase === "reveal";

  return (
    <div className="flex flex-1 flex-col items-center justify-center">
      <div className="flex w-full max-w-sm items-center justify-between gap-3">
        <motion.div
          className="flex flex-1 flex-col items-center"
          initial={{ opacity: 0, x: -24 }}
          animate={{
            opacity: phase === "enter" ? 0 : 1,
            x: phase === "enter" ? -24 : 0,
          }}
          transition={{ duration: 0.55 }}
        >
          <span className="max-w-[7rem] truncate text-center font-display text-[10px] tracking-[0.2em] text-gold/65 uppercase">
            {reading.person1.displayName}
          </span>
          <motion.span
            className="mt-3 font-display text-5xl text-gold/90 drop-shadow-[0_0_16px_rgba(201,162,39,0.35)] md:text-6xl"
            animate={{
              scale: formed ? [1, 1.08, 1] : 1,
              rotate: phase === "align" ? [0, -6, 0] : 0,
            }}
            transition={{
              scale: { duration: 2, repeat: formed ? Infinity : 0 },
              rotate: { duration: 1.2, repeat: phase === "align" ? Infinity : 0 },
            }}
          >
            {reading.person1.sign.symbol}
          </motion.span>
          <p className="mt-2 text-center font-display text-[9px] tracking-[0.25em] text-foreground/40 uppercase">
            {reading.person1.sign.name} · {getElementLabel(reading.person1.sign.element)}
          </p>
        </motion.div>

        <motion.div
          className="flex flex-col items-center px-2"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{
            opacity: phase === "enter" || phase === "align" ? 0 : 1,
            scale: formed ? [1, 1.1, 1] : 1,
          }}
          transition={{
            opacity: { duration: 0.5 },
            scale: { duration: 1.4, repeat: phase === "resonate" ? Infinity : 0 },
          }}
        >
          <span className="font-display text-2xl text-gold/80">✦</span>
          <span className="mt-2 font-display text-3xl font-semibold text-gold">
            {phase === "reveal" ? `${reading.score}%` : `${animatedScore}%`}
          </span>
        </motion.div>

        <motion.div
          className="flex flex-1 flex-col items-center"
          initial={{ opacity: 0, x: 24 }}
          animate={{
            opacity: phase === "enter" ? 0 : 1,
            x: phase === "enter" ? 24 : 0,
          }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          <span className="max-w-[7rem] truncate text-center font-display text-[10px] tracking-[0.2em] text-gold/65 uppercase">
            {reading.person2.displayName}
          </span>
          <motion.span
            className="mt-3 font-display text-5xl text-gold/90 drop-shadow-[0_0_16px_rgba(201,162,39,0.35)] md:text-6xl"
            animate={{
              scale: formed ? [1, 1.08, 1] : 1,
              rotate: phase === "align" ? [0, 6, 0] : 0,
            }}
            transition={{
              scale: { duration: 2, repeat: formed ? Infinity : 0, delay: 0.2 },
              rotate: { duration: 1.2, repeat: phase === "align" ? Infinity : 0, delay: 0.1 },
            }}
          >
            {reading.person2.sign.symbol}
          </motion.span>
          <p className="mt-2 text-center font-display text-[9px] tracking-[0.25em] text-foreground/40 uppercase">
            {reading.person2.sign.name} · {getElementLabel(reading.person2.sign.element)}
          </p>
        </motion.div>
      </div>

      <motion.div
        className="relative mt-8 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-purple-deep/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === "enter" ? 0 : 1 }}
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-purple-glow/80 via-gold-light to-purple-glow/80"
          initial={{ width: "0%" }}
          animate={{
            width:
              phase === "reveal"
                ? `${reading.score}%`
                : `${Math.min(animatedScore, 100)}%`,
          }}
          transition={{ duration: phase === "resonate" ? 0.15 : 0.6 }}
        />
      </motion.div>

      <motion.p
        className="mt-5 text-center font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase"
        animate={{ opacity: phase === "reveal" ? 1 : 0 }}
      >
        {reading.level}
      </motion.p>
    </div>
  );
}

export function SignCompatibilityReading({
  open,
  onClose,
}: SignCompatibilityReadingProps) {
  const { common, screen } = useReadingScreen("astro-compatibility");
  const { setOverlayOpen, setReadingOpen } = useOverlay();
  const [step, setStep] = useState<Step>("couple");
  const [person1Name, setPerson1Name] = useState("");
  const [person1BirthDate, setPerson1BirthDate] = useState("");
  const [person2Name, setPerson2Name] = useState("");
  const [person2BirthDate, setPerson2BirthDate] = useState("");
  const [reading, setReading] = useState<SignCompatibilityResult | null>(null);
  const [phase, setPhase] = useState<Phase>("enter");
  const [animatedScore, setAnimatedScore] = useState(0);

  const staticVerdict = useMemo(
    () => (reading ? buildSignCompatibilityVerdict(reading) : ""),
    [reading],
  );
  const aiContext = useMemo(
    () => ({
      name1: person1Name,
      birthDate1: person1BirthDate,
      name2: person2Name,
      birthDate2: person2BirthDate,
    }),
    [person1Name, person1BirthDate, person2Name, person2BirthDate],
  );
  const ai = useAiReadingText({
    readingId: ASTRO_COMPATIBILITY_READING_ID,
    active: open && step === "reading" && Boolean(reading),
    context: aiContext,
    fallback: staticVerdict,
  });

  const prep = useReadingPreparation({
    active: open && step === "reading" && Boolean(reading),
    dataReady: ai.ready,
  });

  const verdict = ai.text;
  const { displayed, done } = useTypewriter(verdict, phase === "reveal", 22);
  const isComplete = phase === "reveal" && done;

  const buildResult = useCallback(() => {
    if (!reading) {
      return null;
    }

    return buildAstroCompatibilityResult(reading, ai.text);
  }, [reading, ai.text]);

  usePersistPractice({
    readingId: ASTRO_COMPATIBILITY_READING_ID,
    isComplete,
    buildResult,
    enabled: open && step === "reading",
  });

  const canSubmit = isValidSignCoupleInput(
    person1Name,
    person1BirthDate,
    person2Name,
    person2BirthDate,
  );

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
      setStep("couple");
      setPerson1Name("");
      setPerson1BirthDate("");
      setPerson2Name("");
      setPerson2BirthDate("");
      setReading(null);
      setPhase("enter");
      setAnimatedScore(0);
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
    setAnimatedScore(0);

    const alignTimer = window.setTimeout(() => setPhase("align"), 700);
    const resonateTimer = window.setTimeout(() => setPhase("resonate"), 1500);
    const revealTimer = window.setTimeout(() => setPhase("reveal"), 3600);

    return () => {
      window.clearTimeout(alignTimer);
      window.clearTimeout(resonateTimer);
      window.clearTimeout(revealTimer);
    };
  }, [open, step, reading, prep.animationStarted]);

  useEffect(() => {
    if (!open || step !== "reading" || phase !== "resonate" || !reading) {
      return;
    }

    let tick = 0;
    const maxTicks = 18;

    const interval = window.setInterval(() => {
      tick += 1;
      const progress = tick / maxTicks;
      setAnimatedScore(Math.round(reading.score * progress));

      if (tick >= maxTicks) {
        window.clearInterval(interval);
        setAnimatedScore(reading.score);
      }
    }, 90);

    return () => window.clearInterval(interval);
  }, [open, step, phase, reading]);

  const handleSubmitCouple = () => {
    if (!canSubmit) {
      return;
    }

    setReading(
      performSignCompatibilityReading(
        person1Name,
        person1BirthDate,
        person2Name,
        person2BirthDate,
      ),
    );
    setStep("reading");
  };

  const handleBackToCouple = () => {
    setStep("couple");
    setReading(null);
    setPhase("enter");
    setAnimatedScore(0);
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[110] flex flex-col overflow-hidden bg-background px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-[calc(1rem+env(safe-area-inset-top))] md:px-6 md:pt-24"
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
                    {step === "couple" ? screen.headlineStepA : screen.headlineStepB}
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/20 text-gold/70 transition-colors hover:border-gold/40 hover:text-gold"
                aria-label={common.close}
              >
                ✕
              </button>
            </div>

            {step === "couple" ? (
              <div className="scroll-invisible-web min-h-0 flex-1 overflow-y-auto overscroll-contain">
                <div className="flex flex-col justify-center py-2">
                  <div className="rounded-2xl mystic-border bg-purple-deep/20 px-4 py-4">
                    <p className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase">
                      {common.firstPerson}
                    </p>
                    <label
                      htmlFor="astro-compat-name-1"
                      className="mt-3 block font-display text-[10px] tracking-[0.25em] text-foreground/45 uppercase"
                    >
                      {common.name}
                    </label>
                    <input
                      id="astro-compat-name-1"
                      type="text"
                      value={person1Name}
                      maxLength={80}
                      autoComplete="name"
                      placeholder={common.namePlaceholder}
                      onChange={(event) => setPerson1Name(event.target.value)}
                      className="mt-2 w-full rounded-2xl mystic-border bg-purple-deep/30 px-4 py-3.5 font-body text-base text-foreground placeholder:text-foreground/35 focus:border-gold/40 focus:outline-none"
                    />
                    <label
                      htmlFor="astro-compat-date-1"
                      className="mt-3 block font-display text-[10px] tracking-[0.25em] text-foreground/45 uppercase"
                    >
                      {common.birthDate}
                    </label>
                    <input
                      id="astro-compat-date-1"
                      type="date"
                      value={person1BirthDate}
                      max={today}
                      min="1900-01-01"
                      onChange={(event) => setPerson1BirthDate(event.target.value)}
                      className="mt-2 w-full rounded-2xl mystic-border bg-purple-deep/30 px-4 py-3.5 font-body text-base text-foreground focus:border-gold/40 focus:outline-none [color-scheme:dark]"
                    />
                  </div>

                  <div className="mt-4 rounded-2xl mystic-border bg-purple-deep/20 px-4 py-4">
                    <p className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase">
                      {common.secondPerson}
                    </p>
                    <label
                      htmlFor="astro-compat-name-2"
                      className="mt-3 block font-display text-[10px] tracking-[0.25em] text-foreground/45 uppercase"
                    >
                      {common.name}
                    </label>
                    <input
                      id="astro-compat-name-2"
                      type="text"
                      value={person2Name}
                      maxLength={80}
                      autoComplete="name"
                      placeholder={common.namePlaceholder}
                      onChange={(event) => setPerson2Name(event.target.value)}
                      className="mt-2 w-full rounded-2xl mystic-border bg-purple-deep/30 px-4 py-3.5 font-body text-base text-foreground placeholder:text-foreground/35 focus:border-gold/40 focus:outline-none"
                    />
                    <label
                      htmlFor="astro-compat-date-2"
                      className="mt-3 block font-display text-[10px] tracking-[0.25em] text-foreground/45 uppercase"
                    >
                      {common.birthDate}
                    </label>
                    <input
                      id="astro-compat-date-2"
                      type="date"
                      value={person2BirthDate}
                      max={today}
                      min="1900-01-01"
                      onChange={(event) => setPerson2BirthDate(event.target.value)}
                      className="mt-2 w-full rounded-2xl mystic-border bg-purple-deep/30 px-4 py-3.5 font-body text-base text-foreground focus:border-gold/40 focus:outline-none [color-scheme:dark]"
                    />
                  </div>

                  <p className="mt-3 text-sm text-foreground/45">{screen.coupleHint}</p>

                  <button
                    type="button"
                    disabled={!canSubmit}
                    onClick={handleSubmitCouple}
                    className={`mt-6 w-full rounded-full px-6 py-3.5 font-display text-sm tracking-widest uppercase transition-all ${
                      canSubmit
                        ? "bg-gradient-to-r from-gold/90 to-gold-light/90 text-purple-deep glow-gold hover:from-gold hover:to-gold-light"
                        : "cursor-not-allowed border border-gold/35 bg-purple-deep/40 text-gold/50"
                    }`}
                  >
                    {screen.submit}
                  </button>
                </div>
              </div>
            ) : (
              reading && (
                <div className="scroll-invisible-web flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">
                  {prep.isPreparing ? (
                    <div className="flex flex-1 flex-col items-center justify-center">
                      <ReadingPreparation
                        practice="astrology"
                        stage={prep.prepStage}
                        waitingForResponse={prep.waitingForResponse}
                      />
                    </div>
                  ) : (
                    <HarmonyVisual
                      reading={reading}
                      phase={phase}
                      animatedScore={animatedScore}
                    />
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
                      {reading.title}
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
                    onClick={handleBackToCouple}
                    className="mt-4 w-full rounded-full border border-gold/25 px-6 py-3 font-display text-xs tracking-widest text-gold/75 uppercase transition-colors hover:border-gold/45 hover:text-gold md:hidden"
                  >
                    {screen.changeCouple}
                  </button>
                </div>
              )
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
