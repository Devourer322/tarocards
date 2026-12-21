"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FlippableTarotCard } from "@/components/tarot/TarotCardVisual";
import {
  buildThreeCardVerdict,
  drawThreeCards,
} from "@/lib/tarot/cards";
import { useTypewriter } from "@/hooks/useTypewriter";
import { useAiReadingText } from "@/hooks/useAiReadingText";
import { usePersistPractice } from "@/hooks/usePersistPractice";
import { useOverlay } from "@/contexts/overlay-context";
import { ReadingContinueButton } from "@/components/tarot/ReadingContinueButton";
import { useReadingPreparation } from "@/hooks/useReadingPreparation";
import { ReadingPreparation } from "@/components/reading/ReadingPreparation";
import {
  buildTarotThreeResult,
  TAROT_THREE_READING_ID,
} from "@/lib/practices/results/tarot";
import { useReadingScreen } from "@/hooks/useReadingScreen";

type ThreeCardReadingProps = {
  open: boolean;
  onClose: () => void;
};

const INITIAL_DELAY_MS = 500;
const FLIP_DURATION_MS = 850;
const FLIP_GAP_MS = 350;
const REVEAL_DELAY_MS = 500;

export function ThreeCardReading({ open, onClose }: ThreeCardReadingProps) {
  const { common, screen } = useReadingScreen("tarot-three");
  const { setOverlayOpen, setReadingOpen } = useOverlay();
  const spread = useMemo(() => (open ? drawThreeCards() : null), [open]);
  const positions = useMemo(
    () =>
      [
        { key: "past" as const, label: screen.positionPast! },
        { key: "present" as const, label: screen.positionPresent! },
        { key: "future" as const, label: screen.positionFuture! },
      ],
    [screen.positionFuture, screen.positionPast, screen.positionPresent],
  );
  const [flipped, setFlipped] = useState([false, false, false]);
  const [showVerdict, setShowVerdict] = useState(false);

  const staticVerdict = useMemo(
    () => (spread ? buildThreeCardVerdict(spread) : ""),
    [spread],
  );
  const aiContext = useMemo(
    () =>
      spread
        ? {
            cardIds: [spread.past.id, spread.present.id, spread.future.id],
          }
        : {},
    [spread],
  );
  const ai = useAiReadingText({
    readingId: TAROT_THREE_READING_ID,
    active: open && Boolean(spread),
    context: aiContext,
    fallback: staticVerdict,
  });

  const prep = useReadingPreparation({ active: open, dataReady: ai.ready });

  const verdict = ai.text;
  const { displayed, done } = useTypewriter(verdict, showVerdict, 28);
  const isComplete = showVerdict && done;

  const buildResult = useCallback(() => {
    if (!spread) {
      return null;
    }

    return buildTarotThreeResult(spread, ai.text);
  }, [spread, ai.text]);

  usePersistPractice({
    readingId: TAROT_THREE_READING_ID,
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
      setFlipped([false, false, false]);
      setShowVerdict(false);
      return;
    }

    document.body.style.overflow = "hidden";

    if (!prep.animationStarted) {
      return () => {
        document.body.style.overflow = "";
      };
    }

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
      document.body.style.overflow = "";
      flipTimers.forEach((timer) => window.clearTimeout(timer));
      window.clearTimeout(revealTimer);
    };
  }, [open, prep.animationStarted]);

  if (!spread) {
    return null;
  }

  const cards = [
    { position: positions[0], card: spread.past },
    { position: positions[1], card: spread.present },
    { position: positions[2], card: spread.future },
  ] as const;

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
                  <span className="mystic-gradient-text">{screen.headline}</span>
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
                {screen.verdict}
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
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
