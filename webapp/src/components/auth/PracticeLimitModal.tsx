"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";
import { useUserStore } from "@/store/user";

export function PracticeLimitModal() {
  const { messages } = useI18n();
  const practiceLimitModalOpen = useUserStore(
    (state) => state.practiceLimitModalOpen,
  );
  const setPracticeLimitModalOpen = useUserStore(
    (state) => state.setPracticeLimitModalOpen,
  );

  const close = () => setPracticeLimitModalOpen(false);

  return (
    <AnimatePresence>
      {practiceLimitModalOpen && (
        <div className="fixed inset-0 z-[115] md:flex md:items-center md:justify-center md:p-6">
          <motion.button
            type="button"
            className="absolute inset-0 bg-[#050010]/80 backdrop-blur-sm"
            aria-label={messages.limit.close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="practice-limit-modal-title"
            className="glass-card fixed inset-x-4 top-[18vh] z-10 rounded-3xl border border-[#D4A574]/25 px-6 py-10 text-center md:relative md:inset-auto md:w-full md:max-w-md"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35 }}
          >
            <p className="font-display text-[10px] tracking-[0.35em] text-[#D4A574]/80 uppercase">
              {messages.limit.eyebrow}
            </p>

            <h2
              id="practice-limit-modal-title"
              className="mt-4 font-display text-2xl font-semibold leading-snug tracking-wide"
            >
              <span className="text-gold-gradient">{messages.limit.title}</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {messages.limit.body}
            </p>

            <button type="button" onClick={close} className="btn-gold mt-8 w-full">
              {messages.limit.ok}
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}