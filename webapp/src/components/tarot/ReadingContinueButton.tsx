"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";

type ReadingContinueButtonProps = {
  show: boolean;
  onContinue: () => void;
};

export function ReadingContinueButton({
  show,
  onContinue,
}: ReadingContinueButtonProps) {
  const { messages } = useI18n();

  if (!show) {
    return null;
  }

  return (
    <motion.button
      type="button"
      onClick={onContinue}
      className="mt-4 hidden w-full rounded-full bg-gradient-to-r from-gold/90 to-gold-light/90 px-6 py-3.5 font-display text-sm tracking-widest text-purple-deep uppercase glow-gold transition-all hover:from-gold hover:to-gold-light md:block"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {messages.readingsUi.common.continue}
    </motion.button>
  );
}