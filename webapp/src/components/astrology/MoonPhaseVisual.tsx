"use client";

import { motion } from "framer-motion";
import {
  getAmbientStars,
  hashSeed,
} from "@/lib/astrology/constellations";
import {
  getMoonShadowOffset,
  type MoonCalendarResult,
} from "@/lib/astrology/moon-calendar";

export type MoonVisualPhase = "enter" | "rise" | "phase" | "glow" | "reveal";

type MoonPhaseVisualProps = {
  reading: MoonCalendarResult;
  phase: MoonVisualPhase;
  displayIllumination: number;
  displayWaxing: boolean;
};

export function MoonPhaseVisual({
  reading,
  phase,
  displayIllumination,
  displayWaxing,
}: MoonPhaseVisualProps) {
  const ambientStars = getAmbientStars(hashSeed(reading.formattedDate), 36);
  const isLocked = phase === "glow" || phase === "reveal";
  const shadowCx = getMoonShadowOffset(displayIllumination, displayWaxing);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[320px] md:max-w-[360px]">
      <motion.div
        className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(123,63,191,0.16),transparent_70%)]"
        animate={{
          opacity: phase === "enter" ? 0.25 : 0.7,
          scale: isLocked ? [1, 1.05, 1] : 1,
        }}
        transition={{
          opacity: { duration: 0.8 },
          scale: { duration: 2.6, repeat: phase === "reveal" ? Infinity : 0 },
        }}
      />

      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full overflow-visible"
        aria-hidden
      >
        {ambientStars.map((star, index) => (
          <motion.circle
            key={`moon-star-${index}`}
            cx={star.x}
            cy={star.y}
            r={star.size ?? 0.7}
            fill="currentColor"
            className="text-gold/20"
            initial={{ opacity: 0 }}
            animate={{
              opacity: phase === "enter" ? [0.1, 0.4, 0.1] : [0.15, 0.45, 0.15],
            }}
            transition={{
              duration: 2.6 + (index % 4) * 0.35,
              repeat: Infinity,
              delay: index * 0.04,
            }}
          />
        ))}

        <defs>
          <radialGradient id="moonSurface" cx="35%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#f5e6a8" />
            <stop offset="45%" stopColor="#e8c547" />
            <stop offset="100%" stopColor="#b8942a" />
          </radialGradient>
          <filter id="moonGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <motion.circle
          cx="50"
          cy="50"
          r="38"
          fill="url(#moonSurface)"
          filter="url(#moonGlow)"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{
            opacity: phase === "enter" ? 0 : 1,
            scale: phase === "enter" ? 0.6 : isLocked ? [1, 1.03, 1] : 1,
          }}
          transition={{
            opacity: { duration: 0.8 },
            scale: {
              duration: 2.4,
              repeat: isLocked ? Infinity : 0,
            },
          }}
        />

        <motion.circle
          cx={shadowCx}
          cy="50"
          r="38"
          fill="#07050f"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === "enter" ? 0 : 0.96 }}
          transition={{ duration: 0.6 }}
        />
      </svg>

      <motion.div
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
        initial={{ opacity: 0, y: 8 }}
        animate={{
          opacity: isLocked ? 1 : 0,
          y: isLocked ? 0 : 8,
        }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        <span className="font-display text-4xl md:text-5xl">{reading.symbol}</span>
        <p className="mt-3 font-display text-[10px] tracking-[0.35em] text-gold/75 uppercase">
          {reading.phaseName}
        </p>
      </motion.div>
    </div>
  );
}
