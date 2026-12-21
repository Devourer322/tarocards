"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  buildPersonalityNumberVerdict,
  getPersonalityNumber,
  isValidNameInput,
  type PersonalityNumberResult,
} from "@/lib/numerology/personality-number";
import { useTypewriter } from "@/hooks/useTypewriter";
import { useAiReadingText } from "@/hooks/useAiReadingText";
import { usePersistPractice } from "@/hooks/usePersistPractice";
import { useOverlay } from "@/contexts/overlay-context";
import { ReadingContinueButton } from "@/components/tarot/ReadingContinueButton";
import { useReadingPreparation } from "@/hooks/useReadingPreparation";
import { ReadingPreparation } from "@/components/reading/ReadingPreparation";
import {
  buildNumPersonalityResult,
  NUM_PERSONALITY_READING_ID,
} from "@/lib/practices/results/numerology";
import { useReadingScreen } from "@/hooks/useReadingScreen";

type PersonalityNumberReadingProps = {
  open: boolean;
  onClose: () => void;
};

type Step = "name" | "reading";
type Phase = "enter" | "orbit" | "spin" | "lock" | "reveal";

const SPIN_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33] as const;

type PersonalityOrbitVisualProps = {
  reading: PersonalityNumberResult;
  phase: Phase;
  spinValue: number;
  spinLabel: string;
};

function PersonalityOrbitVisual({
  reading,
  phase,
  spinValue,
  spinLabel,
}: PersonalityOrbitVisualProps) {
  const orbitLetters =
    reading.consonants.length > 0
      ? reading.consonants
      : [String(reading.number)];

  return (
    <div className="flex flex-1 flex-col items-center justify-center">
      <motion.p
        className="mb-6 max-w-xs text-center font-display text-xs tracking-[0.35em] text-gold/60 uppercase"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: phase === "enter" ? 0 : 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {reading.displayName}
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
          {orbitLetters.map((letter, index) => (
            <motion.span
              key={`${letter}-${index}`}
              className="absolute left-1/2 top-1/2 font-display text-xl text-gold/75 md:text-2xl"
              style={{
                transform: `rotate(${(360 / orbitLetters.length) * index}deg) translateY(-118px) rotate(-${(360 / orbitLetters.length) * index}deg)`,
              }}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{
                opacity:
                  phase === "enter"
                    ? 0
                    : phase === "lock" || phase === "reveal"
                      ? 0.25
                      : 1,
                scale: phase === "enter" ? 0.5 : 1,
              }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
            >
              {letter}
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
              {phase === "enter" || phase === "orbit" ? "◇" : spinValue}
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
        {spinLabel}
      </motion.p>
    </div>
  );
}

export function PersonalityNumberReading({
  open,
  onClose,
}: PersonalityNumberReadingProps) {
  const { common, screen } = useReadingScreen("num-personality");
  const { setOverlayOpen, setReadingOpen } = useOverlay();
  const [step, setStep] = useState<Step>("name");
  const [nameInput, setNameInput] = useState("");
  const [reading, setReading] = useState<PersonalityNumberResult | null>(null);
  const [phase, setPhase] = useState<Phase>("enter");
  const [spinValue, setSpinValue] = useState(1);

  const staticVerdict = useMemo(
    () => (reading ? buildPersonalityNumberVerdict(reading) : ""),
    [reading],
  );
  const aiContext = useMemo(() => ({ name: nameInput }), [nameInput]);
  const ai = useAiReadingText({
    readingId: NUM_PERSONALITY_READING_ID,
    active: open && step === "reading" && Boolean(reading),
    context: aiContext,
    fallback: staticVerdict,
  });

  const prep = useReadingPreparation({
    active: open && step === "reading" && Boolean(reading),
    dataReady: ai.ready,
  });

  const verdict = ai.text;
  const { displayed, done } = useTypewriter(verdict, phase === "reveal", 26);
  const isComplete = phase === "reveal" && done;

  const buildResult = useCallback(() => {
    if (!reading) {
      return null;
    }

    return buildNumPersonalityResult(reading, ai.text);
  }, [reading, ai.text]);

  usePersistPractice({
    readingId: NUM_PERSONALITY_READING_ID,
    isComplete,
    buildResult,
    enabled: open && step === "reading",
  });

  const canSubmit = isValidNameInput(nameInput);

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
      setStep("name");
      setNameInput("");
      setReading(null);
      setPhase("enter");
      setSpinValue(1);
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
    setSpinValue(1);

    const orbitTimer = window.setTimeout(() => setPhase("orbit"), 700);
    const spinTimer = window.setTimeout(() => setPhase("spin"), 2400);
    const lockTimer = window.setTimeout(() => setPhase("lock"), 4300);
    const revealTimer = window.setTimeout(() => setPhase("reveal"), 5100);

    return () => {
      window.clearTimeout(orbitTimer);
      window.clearTimeout(spinTimer);
      window.clearTimeout(lockTimer);
      window.clearTimeout(revealTimer);
    };
  }, [open, step, reading, prep.animationStarted]);

  useEffect(() => {
    if (!open || step !== "reading" || phase !== "spin" || !reading) {
      return;
    }

    let tick = 0;
    const maxTicks = 20;

    const interval = window.setInterval(() => {
      tick += 1;
      setSpinValue(SPIN_NUMBERS[tick % SPIN_NUMBERS.length]!);

      if (tick >= maxTicks) {
        window.clearInterval(interval);
        setSpinValue(reading.number);
      }
    }, 110);

    return () => window.clearInterval(interval);
  }, [open, step, phase, reading]);

  useEffect(() => {
    if (phase === "lock" && reading) {
      setSpinValue(reading.number);
    }
  }, [phase, reading]);

  const handleSubmitName = () => {
    if (!canSubmit) {
      return;
    }

    setReading(getPersonalityNumber(nameInput));
    setStep("reading");
  };

  const handleBackToName = () => {
    setStep("name");
    setReading(null);
    setPhase("enter");
    setSpinValue(1);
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
          <div className="mx-auto flex w-full max-w-md flex-1 flex-col">
            <div className="mb-5 flex items-center justify-between md:hidden">
              <div>
                <p className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase">
                  {screen.eyebrow}
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold tracking-wide">
                  <span className="mystic-gradient-text">
                    {step === "name" ? screen.headlineStepA : screen.headlineStepB}
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/20 text-gold/70 transition-colors hover:border-gold/40 hover:text-gold md:hidden"
                aria-label={common.close}
              >
                ✕
              </button>
            </div>

            {step === "name" ? (
              <div className="flex flex-1 flex-col justify-center">
                <label
                  htmlFor="personality-name"
                  className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase"
                >
                  {common.nameFull}
                </label>
                <input
                  id="personality-name"
                  type="text"
                  value={nameInput}
                  maxLength={80}
                  autoComplete="name"
                  placeholder={common.nameExample}
                  onChange={(event) => setNameInput(event.target.value)}
                  className="mt-3 w-full rounded-2xl mystic-border bg-purple-deep/30 px-4 py-4 font-body text-base text-foreground placeholder:text-foreground/35 focus:border-gold/40 focus:outline-none"
                />
                <p className="mt-2 text-sm text-foreground/45">
                  {screen.nameHint}
                </p>

                <button
                  type="button"
                  disabled={!canSubmit}
                  onClick={handleSubmitName}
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
                <>
                  {prep.isPreparing ? (
                    <div className="flex flex-1 flex-col items-center justify-center">
                      <ReadingPreparation
                        practice="numerology"
                        stage={prep.prepStage}
                        waitingForResponse={prep.waitingForResponse}
                      />
                    </div>
                  ) : (
                    <PersonalityOrbitVisual
                      reading={reading}
                      phase={phase}
                      spinValue={spinValue}
                      spinLabel={screen.spinLabel ?? ""}
                    />
                  )}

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

                  <button
                    type="button"
                    onClick={handleBackToName}
                    className="mt-4 w-full rounded-full border border-gold/25 px-6 py-3 font-display text-xs tracking-widest text-gold/75 uppercase transition-colors hover:border-gold/45 hover:text-gold md:hidden"
                  >
                    {screen.changeName}
                  </button>
                </>
              )
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
