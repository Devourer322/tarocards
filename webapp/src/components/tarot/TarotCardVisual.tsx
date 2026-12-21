"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  getTarotArcanaLabel,
  TAROT_CARD_BACK,
  type TarotCard,
} from "@/lib/tarot/cards";
import { useI18n } from "@/i18n/I18nProvider";

type TarotCardFaceProps = {
  card?: TarotCard;
  side: "back" | "front";
  compact?: boolean;
};

export function TarotCardFace({ card, side, compact }: TarotCardFaceProps) {
  const { messages } = useI18n();

  if (side === "back") {
    return (
      <div className="absolute inset-0 overflow-hidden rounded-xl border border-gold/35 shadow-[0_0_40px_rgba(123,63,191,0.25)] [backface-visibility:hidden] md:rounded-2xl">
        <Image
          src={TAROT_CARD_BACK}
          alt={messages.readingsUi.common.cardBackAlt}
          fill
          className="object-cover"
          sizes={compact ? "120px" : "260px"}
          priority
        />
      </div>
    );
  }

  if (!card) {
    return null;
  }

  return (
    <div
      className="absolute inset-0 overflow-hidden rounded-xl border border-gold/40 shadow-[0_0_50px_rgba(201,162,39,0.2)] [backface-visibility:hidden] md:rounded-2xl"
      style={{ transform: "rotateY(180deg)" }}
    >
      <Image
        src={card.image}
        alt={card.name}
        fill
        className="object-cover"
        sizes={compact ? "120px" : "260px"}
        priority
      />
      <div
        className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/95 via-background/70 to-transparent ${
          compact ? "px-2 pb-2 pt-6" : "px-4 pb-4 pt-10"
        }`}
      >
        <p
          className={`font-display tracking-[0.35em] text-gold/70 uppercase ${
            compact ? "text-[8px]" : "text-[10px]"
          }`}
        >
          {getTarotArcanaLabel(card)}
        </p>
        <h3
          className={`mt-1 text-center font-display font-semibold tracking-wide text-foreground ${
            compact ? "text-[11px] leading-tight" : "text-lg"
          }`}
        >
          {card.name}
        </h3>
      </div>
    </div>
  );
}

type FlippableTarotCardProps = {
  card: TarotCard;
  flipped: boolean;
  compact?: boolean;
  className?: string;
};

export function FlippableTarotCard({
  card,
  flipped,
  compact,
  className = "",
}: FlippableTarotCardProps) {
  return (
    <div
      className={`relative aspect-[2/3] ${className}`}
      style={{ perspective: 1200 }}
    >
      <motion.div
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{
          opacity: 1,
          scale: 1,
          rotateY: flipped ? 180 : 0,
        }}
        transition={{
          opacity: { duration: 0.5 },
          scale: { duration: 0.5 },
          rotateY: { duration: 0.85, ease: [0.4, 0, 0.2, 1] },
        }}
      >
        <TarotCardFace side="back" compact={compact} />
        <TarotCardFace card={card} side="front" compact={compact} />
      </motion.div>
    </div>
  );
}
