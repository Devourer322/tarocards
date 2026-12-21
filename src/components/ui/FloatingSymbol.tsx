"use client";

import { motion } from "framer-motion";

type FloatingSymbolProps = {
  symbol: string;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  duration?: number;
};

export function FloatingSymbol({
  symbol,
  className = "",
  style,
  delay = 0,
  duration = 6,
}: FloatingSymbolProps) {
  return (
    <motion.span
      className={`pointer-events-none absolute select-none font-display text-gold/20 ${className}`}
      style={style}
      animate={{ y: [-8, 8, -8], rotate: [-5, 5, -5], opacity: [0.15, 0.35, 0.15] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
      aria-hidden
    >
      {symbol}
    </motion.span>
  );
}
