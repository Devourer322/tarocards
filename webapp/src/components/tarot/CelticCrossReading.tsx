"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FlippableTarotCard } from "@/components/tarot/TarotCardVisual";
import { ReadingContinueButton } from "@/components/tarot/ReadingContinueButton";
import {
  buildCelticCrossVerdict,
  getCelticCrossCard,
  performCelticCrossReading,
  type CelticCrossPositionKey,
  type CelticCrossSpread,
} from "@/lib/tarot/celtic-cross";
import { useTypewriter } from "@/hooks/useTypewriter";
import { useAiReadingText } from "@/hooks/useAiReadingText";
import { usePersistPractice } from "@/hooks/usePersistPractice";
import { useOverlay } from "@/contexts/overlay-context";
import {
  buildTarotCelticResult,
  TAROT_CELTIC_READING_ID,
} from "@/lib/practices/results/tarot";
import { useReadingPreparation } from "@/hooks/useReadingPreparation";
import { ReadingPreparation } from "@/components/reading/ReadingPreparation";
import type { TarotCard } from "@/lib/tarot/types";
import { useReadingScreen } from "@/hooks/useReadingScreen";

type CelticCrossReadingProps = {
  open: boolean;
  onClose: () => void;
};

type Step = "question" | "reading";

const MIN_QUESTION_LENGTH = 5;
const MAX_QUESTION_LENGTH = 200;
const CARD_COUNT = 10;

const INITIAL_DELAY_MS = 500;
const FLIP_DURATION_MS = 850;
const FLIP_GAP_MS = 220;
const REVEAL_DELAY_MS = 500;

type CelticCardSlotProps = {
  label: string;
  card: TarotCard;
  flipped: boolean;
  className?: string;
};

function CelticCardSlot({
  label,
  card,
  flipped,
  className = "",
}: CelticCardSlotProps) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <p className="mb-1 text-center font-display text-[8px] tracking-[0.2em] text-gold/65 uppercase md:text-[9px] md:tracking-[0.25em]">
        {label}
      </p>
      <FlippableTarotCard
        card={card}
        flipped={flipped}
        compact
        className="w-full max-w-[88px] md:max-w-[96px]"
      />
    </div>
  );
}

export function CelticCrossReading({ open, onClose }: CelticCrossReadingProps) {
  const { common, screen } = useReadingScreen("tarot-celtic");
  const { setOverlayOpen, setReadingOpen } = useOverlay();
  const [step, setStep] = useState<Step>("question");
  const [question, setQuestion] = useState("");
  const [spread, setSpread] = useState<CelticCrossSpread | null>(null);
  const [flipped, setFlipped] = useState(Array(CARD_COUNT).fill(false));
  const [showVerdict, setShowVerdict] = useState(false);

  const staticVerdict = useMemo(
    () => (spread ? buildCelticCrossVerdict(spread) : ""),
    [spread],
  );
  const aiContext = useMemo(
    () =>
      spread
        ? {
            question: spread.question,
            positions: spread.positions.map((p) => ({
              key: p.key,
              label: p.label,
              cardId: p.card.id,
            })),
          }
        : {},
    [spread],
  );
  const ai = useAiReadingText({
    readingId: TAROT_CELTIC_READING_ID,
    active: open && step === "reading" && Boolean(spread),
    context: aiContext,
    fallback: staticVerdict,
  });

  const prep = useReadingPreparation({
    active: open && step === "reading" && Boolean(spread),
    dataReady: ai.ready,
  });

  const verdict = ai.text;
  const { displayed, done } = useTypewriter(verdict, showVerdict, 18);
  const isComplete = showVerdict && done;

  const buildResult = useCallback(() => {
    if (!spread) {
      return null;
    }

    return buildTarotCelticResult(spread, ai.text);
  }, [spread, ai.text]);

  usePersistPractice({
    readingId: TAROT_CELTIC_READING_ID,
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
      setSpread(null);
      setFlipped(Array(CARD_COUNT).fill(false));
      setShowVerdict(false);
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open || step !== "reading" || !spread || !prep.animationStarted) {
      return;
    }

    setFlipped(Array(CARD_COUNT).fill(false));
    setShowVerdict(false);

    const flipTimers = Array.from({ length: CARD_COUNT }, (_, index) =>
      window.setTimeout(
        () => {
          setFlipped((current) => {
            const next = [...current];
            next[index] = true;
            return next;
          });
        },
        INITIAL_DELAY_MS + index * (FLIP_DURATION_MS + FLIP_GAP_MS),
      ),
    );

    const revealTimer = window.setTimeout(
      () => setShowVerdict(true),
      INITIAL_DELAY_MS +
        CARD_COUNT * (FLIP_DURATION_MS + FLIP_GAP_MS) +
        REVEAL_DELAY_MS,
    );

    return () => {
      flipTimers.forEach((timer) => window.clearTimeout(timer));
      window.clearTimeout(revealTimer);
    };
  }, [open, step, spread, prep.animationStarted]);

  const handleSubmitQuestion = () => {
    if (!canSubmit) {
      return;
    }

    setSpread(performCelticCrossReading(trimmedQuestion));
    setStep("reading");
  };

  const handleBackToQuestion = () => {
    setStep("question");
    setSpread(null);
    setFlipped(Array(CARD_COUNT).fill(false));
    setShowVerdict(false);
  };

  const getFlipIndex = (key: CelticCrossPositionKey) =>
    spread?.positions.findIndex((position) => position.key === key) ?? -1;

  const isFlipped = (key: CelticCrossPositionKey) => {
    const index = getFlipIndex(key);
    return index >= 0 ? (flipped[index] ?? false) : false;
  };

  const renderCrossLayout = (currentSpread: CelticCrossSpread) => {
    const present = getCelticCrossCard(currentSpread, "present");
    const challenge = getCelticCrossCard(currentSpread, "challenge");
    const foundation = getCelticCrossCard(currentSpread, "foundation");
    const past = getCelticCrossCard(currentSpread, "past");
    const crown = getCelticCrossCard(currentSpread, "crown");
    const future = getCelticCrossCard(currentSpread, "future");
    const self = getCelticCrossCard(currentSpread, "self");
    const environment = getCelticCrossCard(currentSpread, "environment");
    const hopes = getCelticCrossCard(currentSpread, "hopes");
    const outcome = getCelticCrossCard(currentSpread, "outcome");

    return (
      <>
        <div className="practice-picker-scroll mystic-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain md:hidden">
          <div className="grid grid-cols-2 gap-3 pb-2">
            {currentSpread.positions.map((position) => (
              <CelticCardSlot
                key={position.key}
                label={position.shortLabel}
                card={position.card}
                flipped={isFlipped(position.key)}
              />
            ))}
          </div>
        </div>

        <div className="hidden min-h-0 flex-1 flex-col justify-center md:flex">
          <div className="mx-auto grid w-full max-w-3xl grid-cols-7 grid-rows-5 gap-3 px-2">
            <div className="col-start-4 row-start-1">
              <CelticCardSlot
                label={crown.shortLabel}
                card={crown.card}
                flipped={isFlipped("crown")}
              />
            </div>

            <div className="col-start-2 row-start-2">
              <CelticCardSlot
                label={past.shortLabel}
                card={past.card}
                flipped={isFlipped("past")}
              />
            </div>

            <div className="col-start-4 row-start-2">
              <div className="flex flex-col items-center">
                <p className="mb-1 text-center font-display text-[9px] tracking-[0.25em] text-gold/65 uppercase">
                  {present.shortLabel} · {challenge.shortLabel}
                </p>
                <div
                  className="relative aspect-[2/3] w-full max-w-[96px]"
                  style={{ perspective: 1200 }}
                >
                  <div className="absolute inset-0">
                    <FlippableTarotCard
                      card={present.card}
                      flipped={isFlipped("present")}
                      compact
                      className="h-full w-full"
                    />
                  </div>
                  <div className="absolute inset-0 rotate-90">
                    <FlippableTarotCard
                      card={challenge.card}
                      flipped={isFlipped("challenge")}
                      compact
                      className="h-full w-full"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="col-start-6 row-start-2">
              <CelticCardSlot
                label={future.shortLabel}
                card={future.card}
                flipped={isFlipped("future")}
              />
            </div>

            <div className="col-start-4 row-start-3">
              <CelticCardSlot
                label={foundation.shortLabel}
                card={foundation.card}
                flipped={isFlipped("foundation")}
              />
            </div>

            <div className="col-start-1 row-start-5">
              <CelticCardSlot
                label={self.shortLabel}
                card={self.card}
                flipped={isFlipped("self")}
              />
            </div>
            <div className="col-start-3 row-start-5">
              <CelticCardSlot
                label={environment.shortLabel}
                card={environment.card}
                flipped={isFlipped("environment")}
              />
            </div>
            <div className="col-start-5 row-start-5">
              <CelticCardSlot
                label={hopes.shortLabel}
                card={hopes.card}
                flipped={isFlipped("hopes")}
              />
            </div>
            <div className="col-start-7 row-start-5">
              <CelticCardSlot
                label={outcome.shortLabel}
                card={outcome.card}
                flipped={isFlipped("outcome")}
              />
            </div>
          </div>
        </div>
      </>
    );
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
          <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col">
            <div className="mb-5 flex items-center justify-between md:hidden">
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
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/20 text-gold/70 transition-colors hover:border-gold/40 hover:text-gold md:hidden"
                aria-label={common.close}
              >
                ✕
              </button>
            </div>

            {step === "question" ? (
              <div className="flex flex-1 flex-col justify-center">
                <label
                  htmlFor="celtic-cross-question"
                  className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase"
                >
                  {common.yourQuestion}
                </label>
                <textarea
                  id="celtic-cross-question"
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
              spread && (
                <>
                  <div className="mb-4 rounded-2xl mystic-border px-4 py-3 md:mx-auto md:w-full md:max-w-2xl">
                    <p className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase">
                      {common.question}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/75 md:text-base">
                      {spread.question}
                    </p>
                  </div>

                  {prep.isPreparing ? (
                    <div className="flex min-h-0 flex-1 flex-col items-center justify-center">
                      <ReadingPreparation
                        practice="tarot"
                        stage={prep.prepStage}
                        waitingForResponse={prep.waitingForResponse}
                      />
                    </div>
                  ) : (
                    renderCrossLayout(spread)
                  )}

                  <motion.div
                    className="mt-4 min-h-[140px] rounded-2xl mystic-border px-4 py-4 md:mx-auto md:w-full md:max-w-2xl md:px-5"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{
                      opacity: showVerdict ? 1 : 0,
                      y: showVerdict ? 0 : 16,
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <p className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase">
                      {common.interpretation}
                    </p>
                    <p className="mt-3 min-h-[4.5rem] whitespace-pre-line text-base leading-relaxed text-foreground/80 md:text-lg">
                      {displayed}
                      {showVerdict && !done && (
                        <span className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-gold/80 align-middle" />
                      )}
                    </p>
                  </motion.div>

                  <div className="md:mx-auto md:w-full md:max-w-2xl">
                    <ReadingContinueButton
                      show={showVerdict && done}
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
                </>
              )
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
