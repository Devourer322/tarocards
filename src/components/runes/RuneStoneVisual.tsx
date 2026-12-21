"use client";

import { motion } from "framer-motion";
import {
  getAmbientStars,
  hashSeed,
} from "@/lib/astrology/constellations";

export type RuneVisualPhase = "enter" | "summon" | "cycle" | "lock" | "reveal";

type RuneStoneVisualProps = {
  seed: string;
  phase: RuneVisualPhase;
  displaySymbol: string;
  displayName: string;
  compact?: boolean;
  stoneId?: string;
};

export function RuneStoneVisual({
  seed,
  phase,
  displaySymbol,
  displayName,
  compact = false,
  stoneId = "default",
}: RuneStoneVisualProps) {
  const ambientStars = getAmbientStars(hashSeed(seed), compact ? 14 : 28);
  const isLocked = phase === "lock" || phase === "reveal";
  const isActive = phase === "summon" || phase === "cycle";
  const surfaceId = `runeStoneSurface-${stoneId}`;
  const glowId = `runeStoneGlow-${stoneId}`;

  return (
    <div
      className={`relative mx-auto aspect-[4/5] w-full ${
        compact ? "max-w-[112px] md:max-w-[128px]" : "max-w-[240px] md:max-w-[280px]"
      }`}
    >
      <motion.div
        className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_center,rgba(123,63,191,0.18),transparent_72%)]"
        animate={{
          opacity: phase === "enter" ? 0.2 : 0.75,
          scale: isLocked ? [1, 1.04, 1] : 1,
        }}
        transition={{
          opacity: { duration: 0.8 },
          scale: { duration: 2.4, repeat: isLocked ? Infinity : 0 },
        }}
      />

      <svg
        viewBox="0 0 100 125"
        className="absolute inset-0 h-full w-full overflow-visible"
        aria-hidden
      >
        {ambientStars.map((star, index) => (
          <motion.circle
            key={`rune-star-${stoneId}-${index}`}
            cx={star.x}
            cy={star.y * 1.25}
            r={star.size ?? 0.65}
            fill="currentColor"
            className="text-gold/20"
            initial={{ opacity: 0 }}
            animate={{
              opacity: phase === "enter" ? [0.08, 0.35, 0.08] : [0.12, 0.42, 0.12],
            }}
            transition={{
              duration: 2.4 + (index % 4) * 0.3,
              repeat: Infinity,
              delay: index * 0.035,
            }}
          />
        ))}

        <defs>
          <linearGradient id={surfaceId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3d3550" />
            <stop offset="45%" stopColor="#2a2438" />
            <stop offset="100%" stopColor="#17121f" />
          </linearGradient>
          <filter id={glowId} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <motion.path
          d="M50 8 C72 8 88 24 88 46 L88 79 C88 101 72 117 50 117 C28 117 12 101 12 79 L12 46 C12 24 28 8 50 8 Z"
          fill={`url(#${surfaceId})`}
          stroke="rgba(201,162,39,0.35)"
          strokeWidth="1.2"
          filter={`url(#${glowId})`}
          initial={{ opacity: 0, scale: 0.82, y: 8 }}
          animate={{
            opacity: phase === "enter" ? 0 : 1,
            scale: phase === "enter" ? 0.82 : isLocked ? [1, 1.02, 1] : 1,
            y: phase === "enter" ? 8 : 0,
          }}
          transition={{
            opacity: { duration: 0.7 },
            scale: { duration: 2.2, repeat: isLocked ? Infinity : 0 },
            y: { duration: 0.7 },
          }}
        />

        <motion.path
          d="M50 18 C66 18 78 30 78 46 L78 79 C78 95 66 107 50 107 C34 107 22 95 22 79 L22 46 C22 30 34 18 50 18 Z"
          fill="none"
          stroke="rgba(201,162,39,0.12)"
          strokeWidth="0.8"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === "enter" ? 0 : 0.8 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        />
      </svg>

      <motion.div
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{
          opacity: phase === "enter" ? 0 : 1,
          scale: isLocked ? 1.06 : isActive ? [0.96, 1.04, 0.96] : 1,
        }}
        transition={{
          opacity: { duration: 0.5 },
          scale: isActive
            ? { duration: 1.2, repeat: Infinity }
            : { duration: 0.45 },
        }}
      >
        <motion.span
          key={`${stoneId}-${phase}-${displaySymbol}`}
          className={`font-display text-gold ${
            compact ? "text-4xl md:text-5xl" : "text-6xl md:text-7xl"
          }`}
          initial={{ opacity: 0, filter: "blur(8px)" }}
          animate={{
            opacity: 1,
            filter: "blur(0px)",
            textShadow: isLocked
              ? "0 0 24px rgba(201,162,39,0.45)"
              : "0 0 12px rgba(201,162,39,0.2)",
          }}
          transition={{ duration: phase === "cycle" ? 0.08 : 0.4 }}
        >
          {phase === "enter" || phase === "summon" ? "✦" : displaySymbol}
        </motion.span>

        <motion.p
          className={`mt-3 text-center font-display tracking-[0.25em] text-gold/75 uppercase ${
            compact
              ? "text-[8px] leading-tight md:text-[9px]"
              : "mt-4 text-[10px] tracking-[0.35em]"
          }`}
          initial={{ opacity: 0, y: 6 }}
          animate={{
            opacity: isLocked ? 1 : 0,
            y: isLocked ? 0 : 6,
          }}
          transition={{ duration: 0.45, delay: 0.1 }}
        >
          {displayName}
        </motion.p>
      </motion.div>

      <motion.div
        className="pointer-events-none absolute inset-x-6 bottom-8 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent"
        animate={{ opacity: isActive ? [0.2, 0.7, 0.2] : isLocked ? 0.55 : 0.15 }}
        transition={{
          duration: 1.6,
          repeat: isActive ? Infinity : 0,
        }}
      />
    </div>
  );
}
