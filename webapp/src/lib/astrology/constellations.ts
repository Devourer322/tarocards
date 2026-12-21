import type { ZodiacSignId } from "@/lib/astrology/zodiac";

export type ConstellationStar = {
  x: number;
  y: number;
  size?: number;
};

export type ConstellationPattern = {
  stars: ConstellationStar[];
  edges: [number, number][];
};

export const CONSTELLATIONS: Record<ZodiacSignId, ConstellationPattern> = {
  aries: {
    stars: [
      { x: 28, y: 62, size: 1.2 },
      { x: 38, y: 48, size: 1.4 },
      { x: 50, y: 38, size: 1.6 },
      { x: 62, y: 32, size: 1.3 },
      { x: 72, y: 28, size: 1.1 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
  taurus: {
    stars: [
      { x: 30, y: 42, size: 1.3 },
      { x: 42, y: 34, size: 1.5 },
      { x: 54, y: 30, size: 1.7 },
      { x: 66, y: 34, size: 1.5 },
      { x: 78, y: 42, size: 1.3 },
      { x: 54, y: 52, size: 1.2 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [2, 5],
    ],
  },
  gemini: {
    stars: [
      { x: 34, y: 28, size: 1.4 },
      { x: 34, y: 44, size: 1.2 },
      { x: 34, y: 60, size: 1.3 },
      { x: 34, y: 76, size: 1.4 },
      { x: 66, y: 28, size: 1.4 },
      { x: 66, y: 44, size: 1.2 },
      { x: 66, y: 60, size: 1.3 },
      { x: 66, y: 76, size: 1.4 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [4, 5],
      [5, 6],
      [6, 7],
      [1, 5],
      [2, 6],
    ],
  },
  cancer: {
    stars: [
      { x: 50, y: 24, size: 1.2 },
      { x: 38, y: 38, size: 1.4 },
      { x: 50, y: 50, size: 1.6 },
      { x: 62, y: 38, size: 1.4 },
      { x: 42, y: 68, size: 1.2 },
      { x: 58, y: 68, size: 1.2 },
    ],
    edges: [
      [0, 1],
      [0, 3],
      [1, 2],
      [3, 2],
      [2, 4],
      [2, 5],
    ],
  },
  leo: {
    stars: [
      { x: 72, y: 26, size: 1.5 },
      { x: 62, y: 34, size: 1.3 },
      { x: 54, y: 46, size: 1.4 },
      { x: 46, y: 58, size: 1.6 },
      { x: 38, y: 50, size: 1.2 },
      { x: 32, y: 38, size: 1.1 },
      { x: 48, y: 72, size: 1.3 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [3, 6],
    ],
  },
  virgo: {
    stars: [
      { x: 50, y: 22, size: 1.2 },
      { x: 42, y: 36, size: 1.3 },
      { x: 50, y: 48, size: 1.5 },
      { x: 58, y: 36, size: 1.3 },
      { x: 44, y: 62, size: 1.2 },
      { x: 56, y: 62, size: 1.2 },
      { x: 50, y: 78, size: 1.4 },
    ],
    edges: [
      [0, 1],
      [0, 3],
      [1, 2],
      [3, 2],
      [2, 4],
      [2, 5],
      [4, 6],
      [5, 6],
    ],
  },
  libra: {
    stars: [
      { x: 28, y: 58, size: 1.3 },
      { x: 38, y: 42, size: 1.4 },
      { x: 50, y: 34, size: 1.6 },
      { x: 62, y: 42, size: 1.4 },
      { x: 72, y: 58, size: 1.3 },
      { x: 50, y: 52, size: 1.2 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [1, 5],
      [3, 5],
    ],
  },
  scorpio: {
    stars: [
      { x: 24, y: 34, size: 1.3 },
      { x: 34, y: 40, size: 1.4 },
      { x: 44, y: 48, size: 1.5 },
      { x: 54, y: 54, size: 1.4 },
      { x: 64, y: 58, size: 1.3 },
      { x: 74, y: 62, size: 1.2 },
      { x: 82, y: 72, size: 1.1 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
    ],
  },
  sagittarius: {
    stars: [
      { x: 28, y: 68, size: 1.2 },
      { x: 38, y: 56, size: 1.3 },
      { x: 48, y: 46, size: 1.5 },
      { x: 58, y: 36, size: 1.4 },
      { x: 68, y: 28, size: 1.6 },
      { x: 56, y: 58, size: 1.2 },
      { x: 72, y: 48, size: 1.1 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [2, 5],
      [3, 6],
      [5, 6],
    ],
  },
  capricorn: {
    stars: [
      { x: 34, y: 72, size: 1.2 },
      { x: 44, y: 58, size: 1.3 },
      { x: 54, y: 44, size: 1.5 },
      { x: 64, y: 32, size: 1.4 },
      { x: 72, y: 24, size: 1.3 },
      { x: 58, y: 68, size: 1.1 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [0, 5],
      [1, 5],
    ],
  },
  aquarius: {
    stars: [
      { x: 26, y: 40, size: 1.2 },
      { x: 38, y: 34, size: 1.3 },
      { x: 50, y: 38, size: 1.4 },
      { x: 62, y: 34, size: 1.3 },
      { x: 74, y: 40, size: 1.2 },
      { x: 42, y: 58, size: 1.2 },
      { x: 58, y: 58, size: 1.2 },
      { x: 50, y: 72, size: 1.3 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [1, 5],
      [3, 6],
      [5, 7],
      [6, 7],
    ],
  },
  pisces: {
    stars: [
      { x: 28, y: 38, size: 1.3 },
      { x: 38, y: 48, size: 1.4 },
      { x: 48, y: 58, size: 1.5 },
      { x: 58, y: 48, size: 1.4 },
      { x: 68, y: 38, size: 1.3 },
      { x: 38, y: 68, size: 1.2 },
      { x: 58, y: 68, size: 1.2 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [1, 5],
      [3, 6],
      [5, 6],
    ],
  },
};

export function getScatterPosition(index: number, seed: number): { x: number; y: number } {
  const angle = index * 2.399963 + seed * 0.17;
  const radius = 18 + (index % 5) * 7 + (seed % 11);

  return {
    x: 50 + Math.cos(angle) * radius,
    y: 50 + Math.sin(angle) * radius,
  };
}

export function getAmbientStars(seed: number, count = 48): ConstellationStar[] {
  return Array.from({ length: count }, (_, index) => {
    const angle = index * 0.92 + seed * 0.03;
    const radius = 8 + ((index * 17 + seed) % 42);

    return {
      x: 50 + Math.cos(angle) * radius,
      y: 50 + Math.sin(angle) * radius,
      size: 0.6 + (index % 3) * 0.25,
    };
  });
}

export function hashSeed(value: string): number {
  let hash = 0;

  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }

  return hash;
}
