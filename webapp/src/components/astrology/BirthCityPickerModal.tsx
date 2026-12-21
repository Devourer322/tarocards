"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BIRTH_CITIES } from "@/lib/astrology/birth-cities";
import { useI18n } from "@/i18n/I18nProvider";

type BirthCityPickerModalProps = {
  open: boolean;
  cityId: string;
  onClose: () => void;
  onSelect: (cityId: string) => void;
};

export function BirthCityPickerModal({
  open,
  cityId,
  onClose,
  onSelect,
}: BirthCityPickerModalProps) {
  const { messages } = useI18n();
  const common = messages.readingsUi.common;

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const handleSelect = (nextCityId: string) => {
    onSelect(nextCityId);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[120] md:hidden">
          <motion.button
            type="button"
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            aria-label={common.closeCityPicker}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="birth-city-picker-title"
            className="fixed inset-x-0 bottom-0 z-10 flex max-h-[78dvh] flex-col overflow-hidden rounded-t-3xl mystic-border glow-gold bg-background"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
          >
            <div className="flex justify-center pt-3 pb-1">
              <div className="h-1 w-10 rounded-full bg-gold/30" aria-hidden />
            </div>

            <div className="flex items-center justify-between border-b border-gold/10 px-5 pb-4 pt-2">
              <div>
                <p className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase">
                  {common.pickCityTitle}
                </p>
                <h3
                  id="birth-city-picker-title"
                  className="mt-1 font-display text-xl font-semibold tracking-wide"
                >
                  <span className="mystic-gradient-text">{common.pickCityHeadline}</span>
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/20 text-gold/70 transition-colors hover:border-gold/40 hover:text-gold"
                aria-label={common.close}
              >
                ✕
              </button>
            </div>

            <div className="practice-picker-scroll mystic-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-3 pb-[calc(1rem+env(safe-area-inset-bottom))]">
              <ul className="space-y-2">
                {BIRTH_CITIES.map((city) => {
                  const isSelected = city.id === cityId;

                  return (
                    <li key={city.id}>
                      <button
                        type="button"
                        onClick={() => handleSelect(city.id)}
                        className={`w-full rounded-2xl px-4 py-3.5 text-left font-body text-base transition-colors ${
                          isSelected
                            ? "border border-gold/35 bg-gold/10 text-gold"
                            : "border border-gold/10 bg-purple-deep/20 text-foreground/85 hover:border-gold/25 hover:bg-purple-deep/35"
                        }`}
                      >
                        {city.name}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
