/** Детерминированное поле звёзд (~72), как на aitarot.pro (fixed backdrop). */

export type BackdropStar = {
  left: string;
  top: string;
  size: 1 | 2;
  opacity: number;
  delay: string;
  duration: string;
  hiddenSm?: boolean;
};

function seededStars(count: number): BackdropStar[] {
  let state = 728_199;
  const rand = () => {
    state = (state * 16_807) % 2_147_483_647;
    return (state - 1) / 2_147_483_646;
  };

  return Array.from({ length: count }, (_, i) => ({
    left: `${(rand() * 96 + 2).toFixed(2)}%`,
    top: `${(rand() * 94 + 3).toFixed(2)}%`,
    size: rand() > 0.82 ? 2 : 1,
    opacity: 0.22 + rand() * 0.48,
    delay: `${(rand() * 3).toFixed(2)}s`,
    duration: `${(3.2 + rand() * 4.8).toFixed(2)}s`,
    hiddenSm: i % 3 === 1,
  }));
}

export const backdropStars = seededStars(72);