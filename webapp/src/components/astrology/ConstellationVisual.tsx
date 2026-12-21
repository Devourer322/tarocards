"use client";

import { motion } from "framer-motion";
import {
  CONSTELLATIONS,
  getAmbientStars,
  getScatterPosition,
  hashSeed,
} from "@/lib/astrology/constellations";
import type { ZodiacSign } from "@/lib/astrology/zodiac";

export type ConstellationPhase = "scatter" | "gather" | "connect" | "reveal";

type ConstellationVisualProps = {
  sign: ZodiacSign;
  phase: ConstellationPhase;
};

export function ConstellationVisual({ sign, phase }: ConstellationVisualProps) {
  const pattern = CONSTELLATIONS[sign.id];
  const seed = hashSeed(sign.id);
  const ambientStars = getAmbientStars(seed);
  const isFormed = phase === "connect" || phase === "reveal";

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[320px] md:max-w-[360px]">
      <motion.div
        className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(123,63,191,0.18),transparent_68%)]"
        animate={{
          opacity: phase === "scatter" ? 0.35 : 0.75,
          scale: isFormed ? [1, 1.04, 1] : 1,
        }}
        transition={{
          opacity: { duration: 0.8 },
          scale: { duration: 2.4, repeat: phase === "reveal" ? Infinity : 0 },
        }}
      />

      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full overflow-visible"
        aria-hidden
      >
        {ambientStars.map((star, index) => (
          <motion.circle
            key={`ambient-${index}`}
            cx={star.x}
            cy={star.y}
            r={star.size ?? 0.7}
            fill="currentColor"
            className="text-gold/25"
            initial={{ opacity: 0 }}
            animate={{
              opacity: phase === "scatter" ? [0.15, 0.55, 0.15] : [0.1, 0.35, 0.1],
            }}
            transition={{
              duration: 2.8 + (index % 4) * 0.4,
              repeat: Infinity,
              delay: index * 0.05,
            }}
          />
        ))}

        {pattern.edges.map(([from, to], index) => {
          const start = pattern.stars[from]!;
          const end = pattern.stars[to]!;

          return (
            <motion.line
              key={`edge-${from}-${to}`}
              x1={start.x}
              y1={start.y}
              x2={end.x}
              y2={end.y}
              stroke="url(#constellationGlow)"
              strokeWidth={0.55}
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: isFormed ? 1 : 0,
                opacity: isFormed ? 0.85 : 0,
              }}
              transition={{
                pathLength: {
                  duration: 0.7,
                  delay: index * 0.08,
                  ease: "easeInOut",
                },
                opacity: { duration: 0.4, delay: index * 0.08 },
              }}
            />
          );
        })}

        <defs>
          <linearGradient id="constellationGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c9a227" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#e8c547" stopOpacity="1" />
            <stop offset="100%" stopColor="#9b6fd4" stopOpacity="0.7" />
          </linearGradient>
        </defs>
      </svg>

      {pattern.stars.map((star, index) => {
        const scatter = getScatterPosition(index, seed + index);
        const targetX = phase === "scatter" ? scatter.x : star.x;
        const targetY = phase === "scatter" ? scatter.y : star.y;
        const size = (star.size ?? 1) * 1.6;

        return (
          <motion.div
            key={`star-${sign.id}-${index}`}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            initial={{ left: `${scatter.x}%`, top: `${scatter.y}%`, opacity: 0, scale: 0.4 }}
            animate={{
              left: `${targetX}%`,
              top: `${targetY}%`,
              opacity: phase === "scatter" ? [0.4, 1, 0.5] : 1,
              scale: isFormed ? [1, 1.25, 1] : 1,
            }}
            transition={{
              left: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
              top: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
              opacity: {
                duration: phase === "scatter" ? 1.6 : 0.5,
                repeat: phase === "scatter" ? Infinity : 0,
                delay: index * 0.08,
              },
              scale: {
                duration: 1.8,
                repeat: isFormed ? Infinity : 0,
                delay: index * 0.06,
              },
            }}
          >
            <span
              className="relative block rounded-full bg-gold-light glow-gold"
              style={{ width: size * 4, height: size * 4 }}
            />
            <span
              className="absolute inset-0 block animate-ping rounded-full bg-gold/40"
              style={{
                width: size * 4,
                height: size * 4,
                animationDuration: `${2.4 + index * 0.2}s`,
                opacity: isFormed ? 0.45 : 0.2,
              }}
            />
          </motion.div>
        );
      })}

      <motion.div
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{
          opacity: isFormed ? 1 : 0,
          scale: isFormed ? 1 : 0.8,
        }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <span className="font-display text-5xl text-gold/90 drop-shadow-[0_0_18px_rgba(201,162,39,0.45)] md:text-6xl">
          {sign.symbol}
        </span>
        <p className="mt-2 font-display text-[10px] tracking-[0.35em] text-gold/75 uppercase">
          {sign.name}
        </p>
      </motion.div>
    </div>
  );
}
