"use client";

import { motion } from "framer-motion";
import { MysticButton } from "@/components/ui/MysticButton";
import { useOverlay } from "@/contexts/overlay-context";

export function About() {
  const { openPracticePicker } = useOverlay();
  return (
    <section id="about" className="relative scroll-mt-28 px-6 py-24">
      <motion.div
        className="mx-auto max-w-3xl text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <p className="font-display text-xs tracking-[0.4em] text-gold/70 uppercase">
          О портале
        </p>
        <h2 className="mt-4 font-display text-4xl font-semibold tracking-wide">
          <span className="mystic-gradient-text">Аркана</span> — где древнее
          встречает современное
        </h2>
        <p className="mt-6 text-xl leading-relaxed text-foreground/60">
          Мы собрали мистические практики в одном пространстве: от классических
          раскладов Таро до глубокого анализа чисел судьбы. Каждый инструмент
          проверен веками — мы лишь открываем к ним дверь.
        </p>

        <motion.div
          className="mt-10 flex flex-wrap items-center justify-center gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {["🔮 Гадание", "🔢 Нумерология", "⭐ Астрология", "ᚠ Руны"].map(
            (tag) => (
              <span
                key={tag}
                className="mystic-border rounded-full px-5 py-2 font-display text-xs tracking-widest text-foreground/70 uppercase"
              >
                {tag}
              </span>
            )
          )}
        </motion.div>

        <div className="mt-12">
          <MysticButton onClick={() => openPracticePicker()}>
            Начать путешествие
          </MysticButton>
        </div>
      </motion.div>
    </section>
  );
}
