"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SPLASH_DURATION_MS = 2800;

const floatingSymbols = ["☽", "✦", "∞", "☉", "✧"];

export function MobileSplash() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    if (isDesktop) {
      return;
    }

    setVisible(true);
    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, SPLASH_DURATION_MS);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex min-h-dvh flex-col items-center justify-center overflow-visible bg-background px-4 md:hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          aria-hidden={!visible}
          role="presentation"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {Array.from({ length: 40 }).map((_, i) => (
              <span
                key={i}
                className="absolute rounded-full bg-white animate-twinkle"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  width: `${Math.random() * 2 + 0.5}px`,
                  height: `${Math.random() * 2 + 0.5}px`,
                  "--delay": `${Math.random() * 3}s`,
                  "--duration": `${Math.random() * 2 + 2}s`,
                } as React.CSSProperties}
              />
            ))}
            <motion.div
              className="absolute top-1/4 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-purple-glow/25 blur-[80px]"
              animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.15, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute bottom-1/4 right-1/4 h-48 w-48 rounded-full bg-gold/15 blur-[60px]"
              animate={{ opacity: [0.2, 0.45, 0.2] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          {floatingSymbols.map((symbol, i) => (
            <motion.span
              key={symbol}
              className="pointer-events-none absolute font-display text-gold/20"
              style={{
                left: `${15 + i * 14}%`,
                top: `${20 + (i % 2) * 50}%`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0.1, 0.35, 0.1], scale: [0.8, 1, 0.8], y: [-6, 6, -6] }}
              transition={{
                delay: 0.3 + i * 0.15,
                duration: 3 + i * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {symbol}
            </motion.span>
          ))}

          <div className="relative z-10 flex w-full max-w-xs flex-col items-center overflow-visible px-8 text-center">
            <motion.div
              className="relative flex h-28 w-28 shrink-0 items-center justify-center overflow-visible"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div
                className="absolute inset-0 rounded-full border border-gold/20"
                animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
              />
              <motion.div
                className="absolute inset-2 rounded-full border border-gold/30"
                animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0, 0.4] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.4 }}
              />
              <motion.div
                className="flex h-20 w-20 items-center justify-center rounded-full border border-gold/40 bg-purple-deep/80 glow-gold"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <motion.span
                  className="font-display text-4xl text-gold"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  ☽
                </motion.span>
              </motion.div>
            </motion.div>

            <motion.h1
              className="splash-title mt-8 w-full font-display text-4xl font-semibold mystic-gradient-text"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              АРКАНА
            </motion.h1>

            <motion.p
              className="splash-subtitle mt-5 w-full font-display text-[11px] text-gold/60 uppercase"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              ✦ портал мистических практик ✦
            </motion.p>

            <motion.div
              className="mt-10 flex items-center justify-center gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
            >
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="h-1.5 w-1.5 rounded-full bg-gold/70"
                  animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    delay: i * 0.2,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
