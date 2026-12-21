"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import type { MysticCatalogCard } from "@/lib/mystic-catalog";
import { formatFlipCardAria } from "@/i18n/catalog";
import { useI18n } from "@/i18n/I18nProvider";
import { StylizedStarPattern } from "./StylizedStarPattern";

type Props = {
  card: MysticCatalogCard;
  revealDelayMs?: number;
  ariaTopic: string;
};

export function MysticFlipCard({ card, revealDelayMs = 0, ariaTopic }: Props) {
  const { messages } = useI18n();
  const [flipped, setFlipped] = useState(false);
  const ariaLabel = formatFlipCardAria(
    messages.catalogUi.flipCardAria,
    card.name,
    ariaTopic,
  );
  const [animEpoch, setAnimEpoch] = useState(0);

  const commitFlip = useCallback((next: boolean) => {
    setFlipped(next);
    if (next) setAnimEpoch((e) => e + 1);
  }, []);

  const setFlippedHover = useCallback(
    (next: boolean) => {
      if (window.matchMedia("(hover: hover)").matches) {
        commitFlip(next);
      }
    },
    [commitFlip],
  );

  const toggleTap = useCallback(() => {
    setFlipped((v) => {
      const next = !v;
      if (next) setAnimEpoch((e) => e + 1);
      return next;
    });
  }, []);

  return (
    <button
      type="button"
      className="group w-full cursor-pointer touch-manipulation border-0 bg-transparent p-0 text-left [perspective:900px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A574]/50 motion-reduce:perspective-none"
      style={{ transitionDelay: `${revealDelayMs}ms` }}
      aria-label={ariaLabel}
      onMouseEnter={() => setFlippedHover(true)}
      onMouseLeave={() => setFlippedHover(false)}
      onFocus={() => setFlippedHover(true)}
      onBlur={() => setFlippedHover(false)}
      onClick={toggleTap}
    >
      <div
        className={`relative aspect-[3/4] w-full transition-transform duration-500 ease-out motion-reduce:transition-none [transform-style:preserve-3d] ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        <div className="absolute inset-0 overflow-hidden rounded-2xl border border-white/10 shadow-lg shadow-black/30 [backface-visibility:hidden]">
          <div className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.02] motion-reduce:transform-none">
            {card.imageSrc ? (
              <Image
                src={card.imageSrc}
                alt=""
                fill
                sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 22vw"
                className="horoscope-card-art"
              />
            ) : (
              <div className="mystic-card-glyph-face flex h-full w-full items-center justify-center">
                {card.glyph ? (
                  <span className="text-gold-gradient font-display text-6xl font-bold drop-shadow-lg sm:text-7xl">
                    {card.glyph}
                  </span>
                ) : null}
              </div>
            )}
          </div>
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050010] via-[#050010]/20 to-transparent"
            aria-hidden
          />
          <div className="absolute inset-x-0 bottom-0 space-y-0.5 bg-gradient-to-t from-[#050010]/95 via-[#050010]/80 to-transparent p-3 pt-10 text-center sm:p-4 sm:pt-12">
            <p className="font-display text-lg font-semibold text-foreground">
              {card.name}
            </p>
            {card.meta ? (
              <p className="text-xs text-muted-foreground">{card.meta}</p>
            ) : null}
            {card.detail ? (
              <p className="text-[10px] leading-snug text-foreground/50 sm:text-xs">
                {card.detail}
              </p>
            ) : null}
          </div>
        </div>

        <div className="absolute inset-0 overflow-hidden rounded-2xl border border-[#D4A574]/25 bg-[#050010] shadow-inner shadow-[#D4A574]/10 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0520] to-[#050010]">
            <StylizedStarPattern
              key={animEpoch}
              pattern={card.pattern}
              active={flipped}
            />
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(212,165,116,0.12),transparent_65%)]"
              aria-hidden
            />
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050010] via-[#050010]/85 to-transparent px-3 pb-3 pt-8 text-center sm:pb-4">
            <p className="text-xs text-muted-foreground">Stylized star pattern</p>
            <p className="font-accent text-sm text-[#E8C99A]">{card.name}</p>
          </div>
        </div>
      </div>
    </button>
  );
}