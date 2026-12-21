"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  getPreparationStageText,
  type ReadingPractice,
} from "@/lib/reading/preparation";
import { useI18n } from "@/i18n/I18nProvider";
import { TAROT_CARD_BACK } from "@/lib/tarot/cards";

type ReadingPreparationProps = {
  practice: ReadingPractice;
  stage: number;
  waitingForResponse?: boolean;
};

function PreparationVisual({
  practice,
  cardBackAlt,
}: {
  practice: ReadingPractice;
  cardBackAlt: string;
}) {
  if (practice === "tarot") {
    return (
      <motion.div
        className="relative aspect-[2/3] w-[min(72vw,260px)]"
        animate={{ rotate: [-2, 2, -2], y: [0, -6, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute inset-0 overflow-hidden rounded-2xl border border-gold/35 shadow-[0_0_40px_rgba(123,63,191,0.25)]">
          <Image
            src={TAROT_CARD_BACK}
            alt={cardBackAlt}
            fill
            className="object-cover"
            sizes="260px"
            priority
          />
        </div>
      </motion.div>
    );
  }

  if (practice === "numerology") {
    return (
      <div className="relative flex h-56 w-56 items-center justify-center md:h-64 md:w-64">
        <motion.div
          className="absolute inset-0 rounded-full border border-gold/20"
          animate={{ scale: [1, 1.05, 1], opacity: [0.35, 0.6, 0.35] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute inset-4 rounded-full border border-purple-glow/25"
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="relative z-10 flex h-28 w-28 items-center justify-center rounded-full bg-purple-deep/40 glow-gold"
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="font-display text-5xl font-semibold mystic-gradient-text">∞</span>
        </motion.div>
      </div>
    );
  }

  if (practice === "astrology") {
    return (
      <div className="relative flex h-56 w-56 items-center justify-center md:h-64 md:w-64">
        <motion.div
          className="absolute inset-0 rounded-full border border-gold/15"
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        >
          {["✦", "☽", "✧", "☉"].map((symbol, index) => (
            <span
              key={symbol}
              className="absolute left-1/2 top-1/2 font-display text-lg text-gold/70"
              style={{
                transform: `rotate(${index * 90}deg) translateY(-92px) rotate(-${index * 90}deg)`,
              }}
            >
              {symbol}
            </span>
          ))}
        </motion.div>
        <motion.span
          className="relative z-10 font-display text-6xl text-gold/85"
          animate={{ scale: [1, 1.08, 1], opacity: [0.75, 1, 0.75] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          ☽
        </motion.span>
      </div>
    );
  }

  return (
    <motion.div
      className="relative flex h-40 w-32 items-center justify-center rounded-[2rem] border border-gold/30 bg-gradient-to-b from-purple-deep/60 to-background/80 shadow-[0_0_40px_rgba(123,63,191,0.25)] md:h-48 md:w-36"
      animate={{ y: [0, -8, 0], rotate: [-1.5, 1.5, -1.5] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
    >
      <span className="font-display text-4xl text-gold/80 md:text-5xl">✦</span>
    </motion.div>
  );
}

export function ReadingPreparation({
  practice,
  stage,
  waitingForResponse = false,
}: ReadingPreparationProps) {
  const { messages } = useI18n();
  const prep = messages.readingsUi.preparation;
  const { common } = messages.readingsUi;
  const stageText = getPreparationStageText(
    practice,
    stage,
    waitingForResponse,
    prep.stages,
    prep.waiting,
  );
  const stages = prep.stages[practice];

  return (
    <div className="flex flex-col items-center gap-8">
      <PreparationVisual practice={practice} cardBackAlt={common.cardBackAlt} />

      <div className="w-full max-w-xs text-center">
        <div className="mb-4 flex gap-2">
          {stages.map((_, index) => (
            <div
              key={index}
              className={`h-1 flex-1 rounded-full transition-colors duration-500 ${
                index <= stage ? "bg-gold" : "bg-gold/20"
              }`}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={stageText}
            className="font-display text-sm tracking-wide text-foreground/75 md:text-base"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
          >
            {stageText}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
