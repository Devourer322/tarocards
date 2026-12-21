"use client";

import { motion } from "framer-motion";
import { PracticeHistoryList } from "@/components/history/PracticeHistoryList";
import { useI18n } from "@/i18n/I18nProvider";

export function HistoryPageClient() {
  const { messages } = useI18n();

  return (
    <main className="container px-4 pb-12 pt-24 md:pt-28">
      <div className="mx-auto max-w-2xl">
        <motion.div
          className="mb-10 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-display text-xs tracking-[0.4em] text-[#D4A574]/80 uppercase">
            {messages.history.eyebrow}
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-wide">
            <span className="text-gold-gradient">{messages.history.title}</span>
          </h1>
          <p className="text-muted-foreground mt-4 text-lg">{messages.history.subtitle}</p>
        </motion.div>

        <PracticeHistoryList />
      </div>
    </main>
  );
}