"use client";

import { motion } from "framer-motion";
import { services } from "@/lib/constants";
import type { PracticeId } from "@/lib/practices";
import { useOverlay } from "@/contexts/overlay-context";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export function Services() {
  const { openPracticePicker } = useOverlay();

  return (
    <section id="services" className="relative z-10 scroll-mt-28 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-display text-xs tracking-[0.4em] text-gold/70 uppercase">
            Практики
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-wide md:text-5xl">
            Выбери свой <span className="mystic-gradient-text">путь</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-foreground/60">
            Каждая практика — ключ к другому измерению знаний о себе и судьбе
          </p>
        </motion.div>

        <motion.div
          className="grid gap-6 sm:grid-cols-2"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {services.map((service) => (
            <motion.button
              key={service.id}
              type="button"
              variants={item}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              onClick={() => openPracticePicker(service.id as PracticeId)}
              className="group mystic-border glow-gold w-full rounded-2xl p-8 text-left transition-all duration-300"
            >
              <span className="font-display text-5xl text-gold/60 transition-colors group-hover:text-gold">
                {service.symbol}
              </span>

              <h3 className="mt-6 font-display text-2xl font-semibold tracking-wide text-foreground">
                {service.title}
              </h3>
              <p className="mt-3 text-lg leading-relaxed text-foreground/60">
                {service.description}
              </p>

              <div className="mt-6 h-px w-full bg-gradient-to-r from-gold/30 via-gold/10 to-transparent" />

              <p className="mt-4 font-display text-xs tracking-widest text-gold/50 uppercase transition-colors group-hover:text-gold">
                Открыть практику →
              </p>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
