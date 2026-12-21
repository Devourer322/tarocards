export type StarPoint = { x: number; y: number };

export type StarPattern = {
  stars: StarPoint[];
  edges: [number, number][];
};

function hashSeed(seed: string): number {
  let h = 2_166_136_261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16_777_619);
  }
  return h >>> 0;
}

/** Детерминированный «звёздный силуэт» для flip-анимации (не IAU). */
export function buildStarPattern(seed: string, pointCount = 6): StarPattern {
  let state = hashSeed(seed);
  const rand = () => {
    state = (state * 1_664_525 + 1_013_904_223) >>> 0;
    return state / 4_294_967_296;
  };

  const stars: StarPoint[] = Array.from({ length: pointCount }, () => ({
    x: Math.round((22 + rand() * 56) * 10) / 10,
    y: Math.round((18 + rand() * 64) * 10) / 10,
  }));

  const edges: [number, number][] = [];
  for (let i = 0; i < pointCount - 1; i++) edges.push([i, i + 1]);
  edges.push([pointCount - 1, 0]);
  if (pointCount > 4) {
    edges.push([0, Math.floor(pointCount / 2)]);
    edges.push([1, pointCount - 2]);
  }

  return { stars, edges };
}