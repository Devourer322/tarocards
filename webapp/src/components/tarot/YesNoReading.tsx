"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FlippableTarotCard } from "@/components/tarot/TarotCardVisual";
import {
  buildYesNoVerdict,
  getYesNoAnswerLabel,
  performYesNoReading,
  type YesNoSpread,
} from "@/lib/tarot/yes-no";
import { useTypewriter } from "@/hooks/useTypewriter";
import { useAiReadingText } from "@/hooks/useAiReadingText";
import { usePersistPractice } from "@/hooks/usePersistPractice";
import { useOverlay } from "@/contexts/overlay-context";
import { ReadingContinueButton } from "@/components/tarot/ReadingContinueButton";
import { useReadingPreparation } from "@/hooks/useReadingPreparation";
import { ReadingPreparation } from "@/components/reading/ReadingPreparation";
import {
  buildTarotYesNoResult,
  TAROT_YES_NO_READING_ID,
} from "@/lib/practices/results/tarot";
import { useReadingScreen } from "@/hooks/useReadingScreen";
import { useI18n } from "@/i18n/I18nProvider";

type YesNoReadingProps = {
  open: boolean;
  onClose: () => void;
};

type Step = "question" | "reading";

const MIN_QUESTION_LENGTH = 5;
const MAX_QUESTION_LENGTH = 200;

const INITIAL_DELAY_MS = 500;
const FLIP_DURATION_MS = 850;
const FLIP_GAP_MS = 350;
const REVEAL_DELAY_MS = 500;

const ANSWER_STYLES = {
  yes: "text-gold glow-gold",
  no: "text-foreground/55",
  neutral: "text-purple-light/90",
} as const;

export function YesNoReading({ open, onClose }: YesNoReadingProps) {
  const { common, screen } = useReadingScreen("tarot-yes-no");
  const { locale } = useI18n();
  const { setOverlayOpen, setReadingOpen } = useOverlay();
  const [step, setStep] = useState<Step>("question");
  const [question, setQuestion] = useState("");
  const [spread, setSpread] = useState<YesNoSpread | null>(null);
  const [flipped, setFlipped] = useState([false, false, false]);
  const [showVerdict, setShowVerdict] = useState(false);

  const staticVerdict = useMemo(
    () => (spread ? buildYesNoVerdict(spread, locale) : ""),
    [spread, locale],
  );
  const aiContext = useMemo(
    () =>
      spread
        ? {
            question: spread.question,
            answer: spread.answer,
            primaryIndex: spread.primaryIndex,
            cardIds: spread.cards.map((c) => c.id),
          }
        : {},
    [spread],
  );
  const ai = useAiReadingText({
    readingId: TAROT_YES_NO_READING_ID,
    active: open && step === "reading" && Boolean(spread),
    context: aiContext,
    fallback: staticVerdict,
  });

  const prep = useReadingPreparation({
    active: open && step === "reading" && Boolean(spread),
    dataReady: ai.ready,
  });

  const verdict = ai.text;
  const { displayed, done } = useTypewriter(verdict, showVerdict, 28);
  const isComplete = showVerdict && done;

  const buildResult = useCallback(() => {
    if (!spread) {
      return null;
    }

    return buildTarotYesNoResult(spread, ai.text);
  }, [spread, ai.text]);

  usePersistPractice({
    readingId: TAROT_YES_NO_READING_ID,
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
      setFlipped([false, false, false]);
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

    setFlipped([false, false, false]);
    setShowVerdict(false);

    const flipTimers = [0, 1, 2].map((index) =>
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
      INITIAL_DELAY_MS + 3 * (FLIP_DURATION_MS + FLIP_GAP_MS) + REVEAL_DELAY_MS,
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

    setSpread(performYesNoReading(trimmedQuestion));
    setStep("reading");
  };

  const handleBackToQuestion = () => {
    setStep("question");
    setSpread(null);
    setFlipped([false, false, false]);
    setShowVerdict(false);
  };

  const orderedCards = spread
    ? [
        {
          key: "influence",
          label: screen.positionInfluence ?? "influence",
          card: spread.cards[(spread.primaryIndex + 1) % 3]!,
          flipIndex: (spread.primaryIndex + 1) % 3,
        },
        {
          key: "answer",
          label: screen.positionAnswer ?? "answer",
          card: spread.cards[spread.primaryIndex]!,
          flipIndex: spread.primaryIndex,
        },
        {
          key: "hint",
          label: screen.positionHint ?? "hint",
          card: spread.cards[(spread.primaryIndex + 2) % 3]!,
          flipIndex: (spread.primaryIndex + 2) % 3,
        },
      ]
    : [];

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
          <div className="mx-auto flex w-full max-w-lg flex-1 flex-col">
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
                  htmlFor="yes-no-question"
                  className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase"
                >
                  {common.yourQuestion}
                </label>
                <textarea
                  id="yes-no-question"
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
                  <div className="mb-4 rounded-2xl mystic-border px-4 py-3">
                    <p className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase">
                      {common.yourQuestion}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/75 md:text-base">
                      {spread.question}
                    </p>
                  </div>

                  <div className="flex flex-1 flex-col items-center justify-center">
                    {prep.isPreparing ? (
                      <ReadingPreparation
                        practice="tarot"
                        stage={prep.prepStage}
                        waitingForResponse={prep.waitingForResponse}
                      />
                    ) : (
                      <>
                        <motion.div
                          className="mb-5 text-center"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{
                            opacity: showVerdict ? 1 : 0,
                            scale: showVerdict ? 1 : 0.9,
                          }}
                          transition={{ duration: 0.45 }}
                        >
                          <p className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase">
                            {screen.verdict}
                          </p>
                          <p
                            className={`mt-2 font-display text-4xl font-semibold tracking-wide md:text-5xl ${ANSWER_STYLES[spread.answer]}`}
                          >
                            {getYesNoAnswerLabel(spread.answer, locale)}
                          </p>
                        </motion.div>

                        <div className="grid w-full max-w-md grid-cols-3 gap-2 md:gap-4">
                          {orderedCards.map(({ key, label, card, flipIndex }) => (
                            <div key={key} className="flex flex-col items-center">
                              <p className="mb-2 font-display text-[9px] tracking-[0.25em] text-gold/65 uppercase md:text-[10px] md:tracking-[0.35em]">
                                {label}
                              </p>
                              <FlippableTarotCard
                                card={card}
                                flipped={flipped[flipIndex] ?? false}
                                compact
                                className="w-full"
                              />
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>

                  <motion.div
                    className="mt-4 min-h-[140px] rounded-2xl mystic-border px-4 py-4 md:px-5"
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
                </>
              )
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
