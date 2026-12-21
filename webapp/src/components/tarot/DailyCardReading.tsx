"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  drawDailyCard,
  getTarotArcanaLabel,
  getTarotCardById,
  TAROT_CARD_BACK,
  type TarotCard,
} from "@/lib/tarot/cards";
import { useTypewriter } from "@/hooks/useTypewriter";
import { useAiReadingText } from "@/hooks/useAiReadingText";
import { useReadingPreparation } from "@/hooks/useReadingPreparation";
import { usePersistPractice } from "@/hooks/usePersistPractice";
import { useOverlay } from "@/contexts/overlay-context";
import { ReadingPreparation } from "@/components/reading/ReadingPreparation";
import { ReadingContinueButton } from "@/components/tarot/ReadingContinueButton";
import {
  buildTarotDailyResult,
  TAROT_DAILY_READING_ID,
  type TarotDailyResult,
} from "@/lib/practices/results/tarot";
import { useReadingScreen } from "@/hooks/useReadingScreen";

type ReadingPhase = "enter" | "sway" | "flip" | "reveal";

type DailyCardReadingProps = {
  open: boolean;
  onClose: () => void;
  replay?: TarotDailyResult;
};

const SWAY_ROTATE_Y = [0, 14, -10, 18, -8, 12, 0];
const SWAY_ROTATE_Z = [0, 3, 6, 9, 12, 8, 0];

function TarotCardFace({
  card,
  side,
  cardBackAlt,
}: {
  card: TarotCard;
  side: "back" | "front";
  cardBackAlt: string;
}) {
  if (side === "back") {
    return (
      <div className="absolute inset-0 overflow-hidden rounded-2xl border border-gold/35 shadow-[0_0_40px_rgba(123,63,191,0.25)] [backface-visibility:hidden]">
        <Image
          src={TAROT_CARD_BACK}
          alt={cardBackAlt}
          fill
          className="object-cover"
          sizes="260px"
          priority
        />
      </div>
    );
  }

  return (
    <div
      className="absolute inset-0 overflow-hidden rounded-2xl border border-gold/40 shadow-[0_0_50px_rgba(201,162,39,0.2)] [backface-visibility:hidden]"
      style={{ transform: "rotateY(180deg)" }}
    >
      <Image
        src={card.image}
        alt={card.name}
        fill
        className="object-cover"
        sizes="260px"
        priority
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/95 via-background/70 to-transparent px-4 pb-4 pt-10">
        <p className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase">
          {getTarotArcanaLabel(card)}
        </p>
        <h3 className="mt-1 text-center font-display text-lg font-semibold tracking-wide text-foreground">
          {card.name}
        </h3>
      </div>
    </div>
  );
}

function resolveDailyCard(
  open: boolean,
  replay?: TarotDailyResult,
): TarotCard | null {
  if (!open) {
    return null;
  }

  if (replay) {
    const snapshot = replay.cards[0];
    const found = getTarotCardById(snapshot.cardId);

    if (!found) {
      return null;
    }

    return {
      ...found,
      dailyMeaning: snapshot.meaning,
    };
  }

  return drawDailyCard();
}

export function DailyCardReading({ open, onClose, replay }: DailyCardReadingProps) {
  const { common, screen } = useReadingScreen("tarot-daily");
  const isReplay = Boolean(replay);
  const { setOverlayOpen, setReadingOpen } = useOverlay();
  const [phase, setPhase] = useState<ReadingPhase>("enter");
  const [flipped, setFlipped] = useState(false);
  const card = useMemo(() => resolveDailyCard(open, replay), [open, replay]);

  const staticVerdict = useMemo(
    () => (card ? card.dailyMeaning : ""),
    [card],
  );
  const aiContext = useMemo(
    () => (card ? { cardId: card.id } : {}),
    [card],
  );
  const ai = useAiReadingText({
    readingId: TAROT_DAILY_READING_ID,
    active: open && Boolean(card),
    context: aiContext,
    fallback: staticVerdict,
    skip: isReplay,
  });

  const prep = useReadingPreparation({
    active: open && Boolean(card),
    skip: isReplay,
    dataReady: isReplay ? true : ai.ready,
  });

  const verdict = isReplay ? (replay?.cards[0].meaning ?? "") : ai.text;
  const { displayed, done } = useTypewriter(
    verdict,
    phase === "reveal" && !isReplay && ai.ready,
    30,
  );
  const visibleMeaning = isReplay ? verdict : displayed;
  const meaningDone = isReplay ? phase === "reveal" : done;
  const isComplete = phase === "reveal" && meaningDone && (isReplay || ai.ready);

  const buildResult = useCallback(() => {
    if (!card || isReplay) {
      return null;
    }

    return buildTarotDailyResult(card, ai.text);
  }, [card, isReplay, ai.text]);

  usePersistPractice({
    readingId: TAROT_DAILY_READING_ID,
    isComplete,
    buildResult,
    enabled: open && !isReplay,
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
      setFlipped(false);
      return;
    }

    document.body.style.overflow = "hidden";

    if (isReplay) {
      setPhase("reveal");
      setFlipped(true);
    } else {
      setPhase("enter");
      setFlipped(false);
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open, isReplay]);

  useEffect(() => {
    if (!open || isReplay || !prep.animationStarted) {
      return;
    }

    const enterTimer = window.setTimeout(() => setPhase("sway"), 700);
    const flipTimer = window.setTimeout(() => {
      setPhase("flip");
      setFlipped(true);
    }, 2800);
    const revealTimer = window.setTimeout(() => setPhase("reveal"), 3800);

    return () => {
      window.clearTimeout(enterTimer);
      window.clearTimeout(flipTimer);
      window.clearTimeout(revealTimer);
    };
  }, [open, isReplay, prep.animationStarted]);

  if (!card) {
    return null;
  }

  const rotateY = flipped ? 180 : phase === "sway" ? SWAY_ROTATE_Y : 0;
  const rotateZ = phase === "sway" ? SWAY_ROTATE_Z : 0;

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
                  practice="tarot"
                  stage={prep.prepStage}
                  waitingForResponse={prep.waitingForResponse}
                />
              ) : (
                <motion.div
                  className="relative aspect-[2/3] w-[min(72vw,260px)]"
                  style={{ perspective: 1200 }}
                  initial={{
                    opacity: isReplay ? 1 : 0,
                    scale: isReplay ? 1 : 0.72,
                    y: isReplay ? 0 : 24,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                  }}
                  transition={{ duration: isReplay ? 0 : 0.7, ease: "easeOut" }}
                >
                  <motion.div
                    className="relative h-full w-full"
                    style={{ transformStyle: "preserve-3d" }}
                    animate={{
                      rotateY,
                      rotateZ,
                    }}
                    transition={
                      isReplay
                        ? { duration: 0 }
                        : phase === "sway"
                          ? { duration: 2, ease: "easeInOut" }
                          : phase === "flip"
                            ? { duration: 0.9, ease: [0.4, 0, 0.2, 1] }
                            : { duration: 0.3 }
                    }
                  >
                    <TarotCardFace card={card} side="back" cardBackAlt={common.cardBackAlt} />
                    <TarotCardFace card={card} side="front" cardBackAlt={common.cardBackAlt} />
                  </motion.div>
                </motion.div>
              )}
            </div>

            <motion.div
              className="min-h-[140px] rounded-2xl mystic-border px-5 py-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{
                opacity: phase === "reveal" ? 1 : 0,
                y: phase === "reveal" ? 0 : 16,
              }}
              transition={{ duration: isReplay ? 0 : 0.5 }}
            >
              <p className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase">
                {common.meaningLabel}
              </p>
              <p className="mt-3 min-h-[4.5rem] text-lg leading-relaxed text-foreground/80">
                {visibleMeaning}
                {phase === "reveal" && !isReplay && !meaningDone && (
                  <span className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-gold/80 align-middle" />
                )}
              </p>
            </motion.div>

            <ReadingContinueButton
              show={isComplete}
              onContinue={onClose}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
