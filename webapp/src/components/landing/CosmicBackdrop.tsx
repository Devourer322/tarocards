import { ASSETS } from "@/lib/assets";
import { backdropStars } from "@/lib/backdrop-stars";

type EdgeCard = {
  src: string;
  position: string;
  tilt: string;
  hideSm?: boolean;
};

/** Порт слоя `pointer-events-none fixed inset-0` с aitarot.pro */
const edgeCards: EdgeCard[] = [
  {
    src: ASSETS.tarot.cardBack,
    position: "left-[3%] top-[16%]",
    tilt: "-rotate-12",
  },
  {
    src: ASSETS.tarot.major.moon,
    position: "right-[4%] top-[10%]",
    tilt: "rotate-12",
  },
  {
    src: ASSETS.tarot.major.star,
    position: "left-[5%] bottom-[10%]",
    tilt: "rotate-6",
  },
  {
    src: ASSETS.tarot.cardBack,
    position: "right-[6%] bottom-[13%]",
    tilt: "-rotate-6",
  },
  {
    src: ASSETS.tarot.major.sun,
    position: "left-[9%] top-[44%]",
    tilt: "-rotate-3",
    hideSm: true,
  },
  {
    src: ASSETS.tarot.major.fool,
    position: "right-[9%] top-[42%]",
    tilt: "rotate-3",
    hideSm: true,
  },
];

export function CosmicBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      <div className="absolute inset-0 bg-[#050010]" />
      <div
        className="absolute inset-0 bg-[radial-gradient(62%_52%_at_12%_8%,rgba(212,165,116,0.16),transparent_70%),radial-gradient(58%_48%_at_88%_92%,rgba(167,139,250,0.14),transparent_70%),radial-gradient(45%_38%_at_80%_12%,rgba(232,194,104,0.07),transparent_70%)]"
      />
      {backdropStars.map((star, i) => (
        <span
          key={i}
          className={`absolute rounded-full bg-white motion-safe:animate-star-twinkle ${star.hiddenSm ? "hidden sm:block" : ""}`}
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            opacity: star.opacity,
            animationDelay: star.delay,
            animationDuration: star.duration,
            ["--min-opacity" as string]: String(
              Math.max(0.12, star.opacity * 0.55),
            ),
          }}
        />
      ))}
      {edgeCards.map((card, i) => (
        <span
          key={i}
          className={`absolute h-20 w-12 sm:h-24 sm:w-14 lg:h-32 lg:w-[4.6rem] ${card.position} ${card.hideSm ? "hidden sm:block" : ""}`}
        >
          <span
            className={`block size-full rounded-md bg-cover bg-center opacity-[0.13] shadow-[0_0_20px_rgba(212,165,116,0.12)] motion-safe:animate-float-slow sm:opacity-[0.16] lg:opacity-[0.16] ${card.tilt}`}
            style={{ backgroundImage: `url(${card.src})` }}
          />
        </span>
      ))}
    </div>
  );
}