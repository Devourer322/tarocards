"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useUserStore } from "@/store/user";

export function PracticeLimitModal() {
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
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            aria-label="Закрыть"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="practice-limit-modal-title"
            className="fixed inset-x-4 top-[18vh] z-10 rounded-3xl mystic-border glow-gold bg-background px-6 py-10 text-center md:relative md:inset-auto md:w-full md:max-w-md"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35 }}
          >
            <p className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase">
              Лимит на сегодня
            </p>

            <h2
              id="practice-limit-modal-title"
              className="mt-4 font-display text-2xl font-semibold leading-snug tracking-wide"
            >
              <span className="mystic-gradient-text">Расклады закончились</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-foreground/70">
              Новые расклады обновятся через 24 часа. Возвращайтесь завтра.
            </p>

            <button
              type="button"
              onClick={close}
              className="mt-8 w-full rounded-full bg-gradient-to-r from-gold/90 to-gold-light/90 px-6 py-3.5 font-display text-sm tracking-widest text-purple-deep uppercase transition hover:from-gold hover:to-gold-light"
            >
              Хорошо
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
