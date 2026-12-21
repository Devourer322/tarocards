"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type MysticButtonProps = {
  children: ReactNode;
  variant?: "primary" | "ghost";
  href?: string;
  onClick?: () => void;
  className?: string;
};

export function MysticButton({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
}: MysticButtonProps) {
  const base =
    "relative inline-flex items-center justify-center gap-2 px-8 py-3 font-display text-sm tracking-widest uppercase transition-all duration-300";

  const variants = {
    primary:
      "bg-gradient-to-r from-gold/90 to-gold-light/90 text-purple-deep glow-gold hover:from-gold hover:to-gold-light",
    ghost:
      "border border-gold/30 text-gold hover:border-gold/60 hover:bg-gold/5",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  const motionProps = {
    whileHover: { scale: 1.03 },
    whileTap: { scale: 0.98 },
  };

  if (href) {
    return (
      <motion.a href={href} className={classes} {...motionProps}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button type="button" onClick={onClick} className={classes} {...motionProps}>
      {children}
    </motion.button>
  );
}
