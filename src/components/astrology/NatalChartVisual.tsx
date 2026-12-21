"use client";

import { motion } from "framer-motion";
import {
  getNatalSignAngle,
  type NatalChartResult,
} from "@/lib/astrology/natal-chart";

export type NatalChartPhase = "spin" | "align" | "glow" | "reveal";

type NatalChartVisualProps = {
  reading: NatalChartResult;
  phase: NatalChartPhase;
};

function markerPosition(angleDeg: number, radius = 38) {
  const rad = (angleDeg * Math.PI) / 180;

  return {
    x: 50 + radius * Math.cos(rad),
    y: 50 + radius * Math.sin(rad),
  };
}

export function NatalChartVisual({ reading, phase }: NatalChartVisualProps) {
  const formed = phase === "glow" || phase === "reveal";
  const placements = [reading.sun, reading.moon, reading.ascendant];

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[320px] md:max-w-[360px]">
      <motion.div
        className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(123,63,191,0.16),transparent_70%)]"
        animate={{
          opacity: formed ? 0.85 : 0.4,
          scale: phase === "reveal" ? [1, 1.03, 1] : 1,
        }}
        transition={{
          opacity: { duration: 0.8 },
          scale: { duration: 2.6, repeat: phase === "reveal" ? Infinity : 0 },
        }}
      />

      <motion.div
        className="absolute inset-0"
        animate={{ rotate: phase === "spin" ? 360 : 0 }}
        transition={{
          duration: 4,
          repeat: phase === "spin" ? Infinity : 0,
          ease: "linear",
        }}
      >
        <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.35"
            className="text-gold/20"
          />
          <circle
            cx="50"
            cy="50"
            r="38"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.25"
            className="text-purple-glow/30"
          />

          {Array.from({ length: 12 }).map((_, index) => {
            const angle = index * 30 - 90;
            const outer = markerPosition(angle, 42);
            const inner = markerPosition(angle, 36);

            return (
              <line
                key={`tick-${index}`}
                x1={inner.x}
                y1={inner.y}
                x2={outer.x}
                y2={outer.y}
                stroke="currentColor"
                strokeWidth="0.35"
                className="text-gold/25"
              />
            );
          })}
        </svg>
      </motion.div>

      {placements.map((placement, index) => {
        const angle = getNatalSignAngle(placement.sign.id);
        const pos = markerPosition(angle, 38);

        return (
          <motion.div
            key={placement.body}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{
              opacity: phase === "spin" ? 0 : 1,
              scale: formed ? [1, 1.12, 1] : 1,
            }}
            transition={{
              opacity: { duration: 0.5, delay: index * 0.12 },
              scale: {
                duration: 2,
                repeat: formed ? Infinity : 0,
                delay: index * 0.15,
              },
            }}
          >
            <div className="flex flex-col items-center">
              <span className="font-display text-2xl text-gold drop-shadow-[0_0_12px_rgba(201,162,39,0.45)] md:text-3xl">
                {placement.glyph}
              </span>
              <span className="mt-1 font-display text-[8px] tracking-[0.2em] text-gold/70 uppercase">
                {placement.sign.symbol}
              </span>
            </div>
          </motion.div>
        );
      })}

      <motion.div
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: formed ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="font-display text-[9px] tracking-[0.35em] text-gold/60 uppercase">
          {reading.sun.sign.name} · {reading.moon.sign.name} · {reading.ascendant.sign.name}
        </span>
      </motion.div>
    </div>
  );
}
