"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "I",
    title: "Сформулируй вопрос",
    description:
      "Сосредоточься на том, что действительно волнует. Чем яснее намерение — тем точнее ответ.",
    icon: "◎",
  },
  {
    number: "II",
    title: "Выбери практику",
    description:
      "Таро, нумерология, астрология или руны — каждый путь ведёт к истине по-своему.",
    icon: "✦",
  },
  {
    number: "III",
    title: "Получи толкование",
    description:
      "Карты, числа и звёзды сложатся в цельный образ. Прислушайся к тому, что откроется.",
    icon: "☽",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative z-10 scroll-mt-28 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-display text-xs tracking-[0.4em] text-gold/70 uppercase">
            Путь искателя
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-wide md:text-5xl">
            Как это <span className="mystic-gradient-text">работает</span>
          </h2>
        </motion.div>

        <div className="relative grid gap-8 md:grid-cols-3">
          <div className="absolute top-1/2 right-0 left-0 hidden h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-gold/20 to-transparent md:block" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              className="relative mystic-border rounded-2xl p-8 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
            >
              <motion.div
                className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-gold/30 bg-purple-deep/80"
                animate={{ boxShadow: ["0 0 20px rgba(201,162,39,0.1)", "0 0 40px rgba(201,162,39,0.25)", "0 0 20px rgba(201,162,39,0.1)"] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
              >
                <span className="text-2xl text-gold">{step.icon}</span>
              </motion.div>

              <p className="font-display text-xs tracking-[0.3em] text-gold/50">
                {step.number}
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-wide">
                {step.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-foreground/60">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
