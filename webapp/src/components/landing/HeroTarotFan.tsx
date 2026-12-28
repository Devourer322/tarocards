"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { ASSETS } from "@/lib/assets";

type FanCardDef = {
  id: string;
  src: string;
  label: string;
  fanClass: string;
  tall?: boolean;
};

const mobileFan: FanCardDef[] = [
  {
    id: "star",
    src: ASSETS.tarot.major.star,
    label: "The Star",
    fanClass:
      "z-[1] -translate-x-[calc(50%+26px)] rotate-[-16deg] origin-bottom",
  },
  {
    id: "moon",
    src: ASSETS.tarot.major.moon,
    label: "The Moon",
    fanClass: "z-[2] -translate-x-1/2",
  },
  {
    id: "fool",
    src: ASSETS.tarot.major.fool,
    label: "The Fool",
    fanClass:
      "z-[1] -translate-x-[calc(50%-26px)] rotate-[16deg] origin-bottom",
  },
];

const desktopFan: FanCardDef[] = [
  {
    id: "star",
    src: ASSETS.tarot.major.star,
    label: "The Star",
    fanClass: "z-[1] -mr-20 rotate-[-14deg] origin-bottom sm:-mr-[4.5rem]",
    tall: true,
  },
  {
    id: "moon",
    src: ASSETS.tarot.major.moon,
    label: "The Moon",
    fanClass: "z-[3] -mx-6 sm:-mx-8",
    tall: true,
  },
  {
    id: "fool",
    src: ASSETS.tarot.major.fool,
    label: "The Fool",
    fanClass: "z-[1] -ml-20 rotate-[14deg] origin-bottom sm:-ml-[4.5rem]",
    tall: true,
  },
];

function HeroFlipCard({
  card,
  sizeClass,
}: {
  card: FanCardDef;
  sizeClass: string;
}) {
  const [flipped, setFlipped] = useState(false);

  const setFlippedHover = useCallback((next: boolean) => {
    if (window.matchMedia("(hover: hover)").matches) {
      setFlipped(next);
    }
  }, []);

  const toggleTap = useCallback(() => {
    setFlipped((v) => !v);
  }, []);

  return (
    <button
      type="button"
      aria-label={`${card.label} — tap to flip`}
      className={`${sizeClass} ${card.fanClass} shrink-0 cursor-pointer touch-manipulation border-0 bg-transparent p-0 [perspective:900px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A574]/50`}
      onMouseEnter={() => setFlippedHover(true)}
      onMouseLeave={() => setFlippedHover(false)}
      onFocus={() => setFlippedHover(true)}
      onBlur={() => setFlippedHover(false)}
      onClick={toggleTap}
    >
      <div
        className={`relative h-full w-full transition-transform duration-500 ease-out motion-reduce:transition-none [transform-style:preserve-3d] ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        <div className="absolute inset-0 overflow-hidden rounded-xl bg-[#0B0C24] shadow-xl shadow-[#B8863C]/15 [backface-visibility:hidden]">
          <Image
            src={card.src}
            alt=""
            fill
            className="object-cover"
            sizes={card.tall ? "160px" : "104px"}
          />
          <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#060614]/90 via-[#060614]/55 to-transparent px-2 pt-6 pb-2 text-center">
            <span className="font-display text-[9px] tracking-wider text-[#F3DFC0] drop-shadow lg:text-[10px]">
              {card.label}
            </span>
          </div>
        </div>
        <div className="absolute inset-0 overflow-hidden rounded-xl bg-[#0B0C24] shadow-xl shadow-[#B8863C]/15 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <Image
            src={ASSETS.tarot.cardBack}
            alt=""
            fill
            className="object-cover"
            sizes={card.tall ? "160px" : "104px"}
          />
        </div>
      </div>
    </button>
  );
}

export function HeroTarotFan() {
  return (
    <>
      <div className="relative mx-auto flex h-[180px] w-full max-w-[240px] items-end justify-center lg:hidden">
        {mobileFan.map((card) => (
          <HeroFlipCard
            key={card.id}
            card={card}
            sizeClass="absolute bottom-0 left-1/2 h-[160px] w-[104px]"
          />
        ))}
      </div>
      <div className="relative mx-auto hidden h-[380px] w-full max-w-[420px] items-end justify-center lg:flex">
        {desktopFan.map((card) => (
          <HeroFlipCard
            key={card.id}
            card={card}
            sizeClass="relative h-[240px] w-[160px]"
          />
        ))}
      </div>
    </>
  );
}