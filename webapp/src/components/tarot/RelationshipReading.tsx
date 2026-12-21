"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FlippableTarotCard } from "@/components/tarot/TarotCardVisual";
import {
  buildRelationshipVerdict,
  getRelationshipFocusLabel,
  performRelationshipReading,
  type RelationshipFocus,
  type RelationshipSpread,
} from "@/lib/tarot/relationship";
import { useTypewriter } from "@/hooks/useTypewriter";
import { useAiReadingText } from "@/hooks/useAiReadingText";
import { usePersistPractice } from "@/hooks/usePersistPractice";
import { useOverlay } from "@/contexts/overlay-context";
import { ReadingContinueButton } from "@/components/tarot/ReadingContinueButton";
import { useReadingPreparation } from "@/hooks/useReadingPreparation";
import { ReadingPreparation } from "@/components/reading/ReadingPreparation";
import {
  buildTarotRelationshipResult,
  TAROT_RELATIONSHIP_READING_ID,
} from "@/lib/practices/results/tarot";
import { useReadingScreen } from "@/hooks/useReadingScreen";

type RelationshipReadingProps = {
  open: boolean;
  onClose: () => void;
};

type Step = "context" | "reading";

const MIN_CONTEXT_LENGTH = 5;
const MAX_CONTEXT_LENGTH = 200;

const INITIAL_DELAY_MS = 500;
const FLIP_DURATION_MS = 850;
const FLIP_GAP_MS = 350;
const REVEAL_DELAY_MS = 500;

export function RelationshipReading({ open, onClose }: RelationshipReadingProps) {
  const { common, screen } = useReadingScreen("tarot-relationship");

  const focusOptions: { id: RelationshipFocus; label: string }[] = useMemo(
    () => [
      { id: "pair", label: screen.focusPair ?? "pair" },
      { id: "crush", label: screen.focusCrush ?? "crush" },
      { id: "uncertain", label: screen.focusUncertain ?? "uncertain" },
    ],
    [screen.focusCrush, screen.focusPair, screen.focusUncertain],
  );

  const positions = useMemo(
    () =>
      [
        { key: "feelings", label: screen.positionFeelings ?? "feelings" },
        { key: "obstacles", label: screen.positionObstacles ?? "obstacles" },
        { key: "perspective", label: screen.positionPerspective ?? "perspective" },
      ] as const,
    [screen.positionFeelings, screen.positionObstacles, screen.positionPerspective],
  );
  const { setOverlayOpen, setReadingOpen } = useOverlay();
  const [step, setStep] = useState<Step>("context");
  const [context, setContext] = useState("");
  const [focus, setFocus] = useState<RelationshipFocus>("pair");
  const [spread, setSpread] = useState<RelationshipSpread | null>(null);
  const [flipped, setFlipped] = useState([false, false, false]);
  const [showVerdict, setShowVerdict] = useState(false);

  const staticVerdict = useMemo(
    () => (spread ? buildRelationshipVerdict(spread) : ""),
    [spread],
  );
  const aiContext = useMemo(
    () =>
      spread
        ? {
            context: spread.context,
            focus: spread.focus,
            cardIds: {
              feelings: spread.feelings.id,
              obstacles: spread.obstacles.id,
              perspective: spread.perspective.id,
            },
          }
        : {},
    [spread],
  );
  const ai = useAiReadingText({
    readingId: TAROT_RELATIONSHIP_READING_ID,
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

    return buildTarotRelationshipResult(spread, ai.text);
  }, [spread, ai.text]);

  usePersistPractice({
    readingId: TAROT_RELATIONSHIP_READING_ID,
    isComplete,
    buildResult,
    enabled: open && step === "reading",
  });

  const trimmedContext = context.trim();
  const canSubmit =
    trimmedContext.length >= MIN_CONTEXT_LENGTH &&
    trimmedContext.length <= MAX_CONTEXT_LENGTH;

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
      setStep("context");
      setContext("");
      setFocus("pair");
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

  const handleSubmitContext = () => {
    if (!canSubmit) {
      return;
    }

    setSpread(performRelationshipReading(trimmedContext, focus));
    setStep("reading");
  };

  const handleBackToContext = () => {
    setStep("context");
    setSpread(null);
    setFlipped([false, false, false]);
    setShowVerdict(false);
  };

  const cards = spread
    ? [
        { position: positions[0], card: spread.feelings },
        { position: positions[1], card: spread.obstacles },
        { position: positions[2], card: spread.perspective },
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
                    {step === "context" ? screen.headlineStepA : screen.headlineStepB}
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

            {step === "context" ? (
              <div className="flex flex-1 flex-col justify-center">
                <p className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase">
                  {screen.connectionTypeLabel}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {focusOptions.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setFocus(option.id)}
                      className={`rounded-full border px-4 py-2 font-display text-[10px] tracking-widest uppercase transition-colors ${
                        focus === option.id
                          ? "border-gold/50 bg-gold/15 text-gold"
                          : "border-gold/20 text-gold/60 hover:border-gold/35 hover:text-gold/80"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>

                <label
                  htmlFor="relationship-context"
                  className="mt-6 font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase"
                >
                  {screen.describeSituationLabel}
                </label>
                <textarea
                  id="relationship-context"
                  value={context}
                  onChange={(event) => setContext(event.target.value)}
                  placeholder={screen.questionPlaceholder}
                  maxLength={MAX_CONTEXT_LENGTH}
                  rows={4}
                  className="mt-3 w-full resize-none rounded-2xl mystic-border bg-purple-deep/30 px-4 py-4 text-base leading-relaxed text-foreground placeholder:text-foreground/35 focus:border-gold/40 focus:outline-none"
                />
                <p className="mt-2 text-right text-xs text-foreground/40">
                  {trimmedContext.length}/{MAX_CONTEXT_LENGTH}
                </p>

                <button
                  type="button"
                  disabled={!canSubmit}
                  onClick={handleSubmitContext}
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
                      {getRelationshipFocusLabel(spread.focus)}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/75 md:text-base">
                      {spread.context}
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
                      <div className="grid w-full max-w-md grid-cols-3 gap-2 md:gap-4">
                        {cards.map(({ position, card }, index) => (
                          <div key={position.key} className="flex flex-col items-center">
                            <p className="mb-2 font-display text-[9px] tracking-[0.25em] text-gold/65 uppercase md:text-[10px] md:tracking-[0.35em]">
                              {position.label}
                            </p>
                            <FlippableTarotCard
                              card={card}
                              flipped={flipped[index] ?? false}
                              compact
                              className="w-full"
                            />
                          </div>
                        ))}
                      </div>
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
                    onClick={handleBackToContext}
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
