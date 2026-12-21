"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RuneStoneVisual, type RuneVisualPhase } from "@/components/runes/RuneStoneVisual";
import {
  buildThreeRuneVerdict,
  drawThreeRunes,
  THREE_RUNE_POSITIONS,
  type ThreeRunePositionKey,
} from "@/lib/runes/three-runes";
import { RUNES } from "@/lib/runes/runes";
import { useTypewriter } from "@/hooks/useTypewriter";
import { useAiReadingText } from "@/hooks/useAiReadingText";
import { usePersistPractice } from "@/hooks/usePersistPractice";
import { useOverlay } from "@/contexts/overlay-context";
import { ReadingContinueButton } from "@/components/tarot/ReadingContinueButton";
import {
  buildRuneThreeResult,
  RUNE_THREE_READING_ID,
} from "@/lib/practices/results/runes";
import { useReadingScreen } from "@/hooks/useReadingScreen";
import { useReadingPreparation } from "@/hooks/useReadingPreparation";
import { ReadingPreparation } from "@/components/reading/ReadingPreparation";

type ThreeRuneReadingProps = {
  open: boolean;
  onClose: () => void;
};

type StoneDisplay = {
  symbol: string;
  name: string;
};

const INITIAL_DELAY_MS = 500;
const SUMMON_MS = 450;
const CYCLE_MS = 1700;
const LOCK_MS = 350;
const STONE_GAP_MS = 280;
const REVEAL_DELAY_MS = 550;
const CYCLE_TICK_MS = 95;
const CYCLE_TICKS = 16;

const STONE_DURATION_MS = SUMMON_MS + CYCLE_MS + LOCK_MS + STONE_GAP_MS;

function createInitialPhases(): RuneVisualPhase[] {
  return ["enter", "enter", "enter"];
}

function createInitialDisplays(): StoneDisplay[] {
  return [
    { symbol: "✦", name: "" },
    { symbol: "✦", name: "" },
    { symbol: "✦", name: "" },
  ];
}

export function ThreeRuneReading({ open, onClose }: ThreeRuneReadingProps) {
  const { common, screen } = useReadingScreen("rune-three");
  const { setOverlayOpen, setReadingOpen } = useOverlay();
  const spread = useMemo(() => (open ? drawThreeRunes() : null), [open]);
  const [phases, setPhases] = useState<RuneVisualPhase[]>(createInitialPhases);
  const [displays, setDisplays] = useState<StoneDisplay[]>(createInitialDisplays);
  const [showVerdict, setShowVerdict] = useState(false);

  const staticVerdict = useMemo(
    () => (spread ? buildThreeRuneVerdict(spread) : ""),
    [spread],
  );
  const aiContext = useMemo(
    () =>
      spread
        ? {
            runeIds: [spread.situation.id, spread.action.id, spread.outcome.id],
          }
        : {},
    [spread],
  );
  const ai = useAiReadingText({
    readingId: RUNE_THREE_READING_ID,
    active: open && Boolean(spread),
    context: aiContext,
    fallback: staticVerdict,
  });

  const prep = useReadingPreparation({ active: open, dataReady: ai.ready });

  const verdict = ai.text;
  const { displayed, done } = useTypewriter(verdict, showVerdict, 26);
  const isComplete = showVerdict && done;

  const buildResult = useCallback(() => {
    if (!spread) {
      return null;
    }

    return buildRuneThreeResult(spread, ai.text);
  }, [spread, ai.text]);

  usePersistPractice({
    readingId: RUNE_THREE_READING_ID,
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
      setPhases(createInitialPhases());
      setDisplays(createInitialDisplays());
      setShowVerdict(false);
      return;
    }

    document.body.style.overflow = "hidden";

    if (!prep.animationStarted) {
      return () => {
        document.body.style.overflow = "";
      };
    }

    const timers: number[] = [];

    THREE_RUNE_POSITIONS.forEach(({ key }, index) => {
      const stoneStart = INITIAL_DELAY_MS + index * STONE_DURATION_MS;

      timers.push(
        window.setTimeout(() => {
          setPhases((current) => {
            const next = [...current];
            next[index] = "summon";
            return next;
          });
        }, stoneStart),
      );

      timers.push(
        window.setTimeout(() => {
          setPhases((current) => {
            const next = [...current];
            next[index] = "cycle";
            return next;
          });
        }, stoneStart + SUMMON_MS),
      );

      timers.push(
        window.setTimeout(() => {
          setPhases((current) => {
            const next = [...current];
            next[index] = "lock";
            return next;
          });

          if (spread) {
            const rune = spread[key as ThreeRunePositionKey];

            setDisplays((current) => {
              const next = [...current];
              next[index] = { symbol: rune.symbol, name: rune.name };
              return next;
            });
          }
        }, stoneStart + SUMMON_MS + CYCLE_MS),
      );
    });

    const revealTimer = window.setTimeout(
      () => setShowVerdict(true),
      INITIAL_DELAY_MS + 3 * STONE_DURATION_MS + REVEAL_DELAY_MS,
    );

    timers.push(revealTimer);

    return () => {
      document.body.style.overflow = "";
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [open, spread, prep.animationStarted]);

  useEffect(() => {
    if (!open || !spread || !prep.animationStarted) {
      return;
    }

    const startTimers: number[] = [];
    const cycleIntervals: number[] = [];
    const lockTimers: number[] = [];

    THREE_RUNE_POSITIONS.forEach(({ key }, index) => {
      const stoneStart = INITIAL_DELAY_MS + index * STONE_DURATION_MS;
      const cycleStart = stoneStart + SUMMON_MS;
      const cycleEnd = cycleStart + CYCLE_MS;
      const rune = spread[key as ThreeRunePositionKey];

      startTimers.push(
        window.setTimeout(() => {
          let tick = 0;

          const interval = window.setInterval(() => {
            tick += 1;
            const sampleRune = RUNES[tick % RUNES.length]!;

            setDisplays((current) => {
              const next = [...current];
              next[index] = { symbol: sampleRune.symbol, name: sampleRune.name };
              return next;
            });

            if (tick >= CYCLE_TICKS) {
              window.clearInterval(interval);
              setDisplays((current) => {
                const next = [...current];
                next[index] = { symbol: rune.symbol, name: rune.name };
                return next;
              });
            }
          }, CYCLE_TICK_MS);

          cycleIntervals.push(interval);
        }, cycleStart),
      );

      lockTimers.push(
        window.setTimeout(() => {
          setDisplays((current) => {
            const next = [...current];
            next[index] = { symbol: rune.symbol, name: rune.name };
            return next;
          });
        }, cycleEnd),
      );
    });

    return () => {
      startTimers.forEach((timer) => window.clearTimeout(timer));
      cycleIntervals.forEach((timer) => window.clearInterval(timer));
      lockTimers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [open, spread, prep.animationStarted]);

  if (!spread) {
    return null;
  }

  const stones = THREE_RUNE_POSITIONS.map(({ key, label }, index) => ({
    key,
    label,
    rune: spread[key as ThreeRunePositionKey],
    phase: phases[index] ?? "enter",
    display: displays[index] ?? { symbol: "✦", name: "" },
  }));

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
                <div className="flex flex-col items-center justify-center py-2">
                  {prep.isPreparing ? (
                    <ReadingPreparation
                      practice="runes"
                      stage={prep.prepStage}
                      waitingForResponse={prep.waitingForResponse}
                    />
                  ) : (
                    <>
                      <div className="grid w-full max-w-md grid-cols-3 gap-2 md:gap-4">
                        {stones.map(({ key, label, rune, phase, display }, index) => (
                          <div key={key} className="flex flex-col items-center">
                            <p className="mb-2 font-display text-[9px] tracking-[0.2em] text-gold/65 uppercase md:text-[10px] md:tracking-[0.3em]">
                              {label}
                            </p>
                            <RuneStoneVisual
                              seed={`${key}-${rune.id}-${index}`}
                              phase={phase}
                              displaySymbol={display.symbol}
                              displayName={display.name}
                              compact
                              stoneId={`spread-${index}`}
                            />
                          </div>
                        ))}
                      </div>

                      <motion.p
                        className="mt-4 text-center font-display text-[10px] tracking-[0.35em] text-foreground/45 uppercase"
                        animate={{
                          opacity: phases.some((phase) => phase === "summon" || phase === "cycle")
                            ? 1
                            : 0,
                        }}
                      >
                        {screen.stonesOpening}
                      </motion.p>
                    </>
                  )}
                </div>

                <motion.div
                  className="mt-4 min-h-[160px] rounded-2xl mystic-border px-4 py-4 md:px-5"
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
                  <p className="mt-3 min-h-[5rem] whitespace-pre-line text-base leading-relaxed text-foreground/80 md:text-lg">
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
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
