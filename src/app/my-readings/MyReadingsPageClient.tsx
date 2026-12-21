"use client";

import { motion } from "framer-motion";
import { PracticeHistoryList } from "@/components/practices/PracticeHistoryList";

export default function MyReadingsPageClient() {
  return (
    <main className="px-6 pt-16 pb-12 md:pt-28">
      <div className="mx-auto max-w-2xl">
        <motion.div
          className="mb-10 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-display text-xs tracking-[0.4em] text-gold/70 uppercase">
            Личное
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-wide">
            <span className="mystic-gradient-text">Мои расклады</span>
          </h1>
          <p className="mt-4 text-lg text-foreground/60">
            Все практики, которые ты уже проходил — нажми, чтобы открыть снова
          </p>
        </motion.div>

        <PracticeHistoryList />
      </div>
    </main>
  );
}