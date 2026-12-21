"use client";

import { useEffect, useMemo } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";
import {
  getTarotArcanaLabel,
  getTarotCardById,
  TAROT_CARD_BACK,
  type TarotCard,
} from "@/lib/tarot/cards";
import type { TarotDailyResult } from "@/lib/practices/results/tarot";

type TarotDailyReplayProps = {
  open: boolean;
  onClose: () => void;
  replay: TarotDailyResult;
};

function TarotCardFace({ card, side }: { card: TarotCard; side: "back" | "front" }) {
  if (side === "back") {
    return (
      <div className="absolute inset-0 overflow-hidden rounded-2xl border border-[#D4A574]/35 shadow-[0_0_40px_rgba(123,63,191,0.25)] [backface-visibility:hidden]">
        <Image
          src={TAROT_CARD_BACK}
          alt=""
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
      className="absolute inset-0 overflow-hidden rounded-2xl border border-[#D4A574]/40 [backface-visibility:hidden]"
      style={{ transform: "rotateY(180deg)" }}
    >
      <Image src={card.image} alt={card.name} fill className="object-cover" sizes="260px" />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050010]/95 via-[#050010]/70 to-transparent px-4 pb-4 pt-10">
        <p className="font-display text-[10px] tracking-[0.35em] text-[#D4A574]/80 uppercase">
          {getTarotArcanaLabel(card)}
        </p>
        <h3 className="mt-1 text-center font-display text-lg font-semibold tracking-wide">
          {card.name}
        </h3>
      </div>
    </div>
  );
}

export function TarotDailyReplay({ open, onClose, replay }: TarotDailyReplayProps) {
  const { messages } = useI18n();

  const card = useMemo(() => {
    const snapshot = replay.cards[0];
    const found = getTarotCardById(snapshot.cardId);
    if (!found) {
      return null;
    }

    return { ...found, dailyMeaning: snapshot.meaning };
  }, [replay]);

  const verdict = replay.cards[0]?.meaning ?? replay.summary;

  useEffect(() => {
    if (!open) {
      return;
    }

    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!card) {
    return null;
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[110] flex flex-col overflow-hidden bg-[#050010] px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-[calc(1rem+env(safe-area-inset-top))] md:pt-24"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="mx-auto flex w-full max-w-md flex-1 flex-col">
            <div className="mb-6">
              <p className="font-display text-[10px] tracking-[0.35em] text-[#D4A574]/80 uppercase">
                {messages.history.tarotDailyLabel}
              </p>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center">
              <div
                className="relative aspect-[2/3] w-[min(72vw,260px)]"
                style={{ perspective: 1200 }}
              >
                <div
                  className="relative h-full w-full"
                  style={{ transformStyle: "preserve-3d", transform: "rotateY(180deg)" }}
                >
                  <TarotCardFace card={card} side="back" />
                  <TarotCardFace card={card} side="front" />
                </div>
              </div>
            </div>

            <div className="glass-card min-h-[140px] rounded-2xl border border-[#D4A574]/20 px-5 py-4">
              <p className="font-display text-[10px] tracking-[0.35em] text-[#D4A574]/80 uppercase">
                {messages.history.meaningLabel}
              </p>
              <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{verdict}</p>
            </div>

            <button type="button" onClick={onClose} className="btn-gold mt-6 w-full">
              {messages.history.closeReplay}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}