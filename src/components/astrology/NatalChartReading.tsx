"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BirthCityPickerModal } from "@/components/astrology/BirthCityPickerModal";
import { NatalChartVisual } from "@/components/astrology/NatalChartVisual";
import {
  BIRTH_CITIES,
  DEFAULT_BIRTH_CITY_ID,
} from "@/lib/astrology/birth-cities";
import {
  buildNatalChartVerdict,
  isValidNatalInput,
  performNatalChartReading,
  type NatalChartResult,
} from "@/lib/astrology/natal-chart";
import { useTypewriter } from "@/hooks/useTypewriter";
import { useAiReadingText } from "@/hooks/useAiReadingText";
import { usePersistPractice } from "@/hooks/usePersistPractice";
import { useOverlay } from "@/contexts/overlay-context";
import { ReadingContinueButton } from "@/components/tarot/ReadingContinueButton";
import {
  ASTRO_NATAL_READING_ID,
  buildAstroNatalResult,
} from "@/lib/practices/results/astrology";
import { useReadingPreparation } from "@/hooks/useReadingPreparation";
import { ReadingPreparation } from "@/components/reading/ReadingPreparation";

type NatalChartReadingProps = {
  open: boolean;
  onClose: () => void;
};

type Step = "birthdata" | "reading";
type Phase = "spin" | "align" | "glow" | "reveal";

export function NatalChartReading({ open, onClose }: NatalChartReadingProps) {
  const { setOverlayOpen, setReadingOpen } = useOverlay();
  const [step, setStep] = useState<Step>("birthdata");
  const [birthDateInput, setBirthDateInput] = useState("");
  const [birthTimeInput, setBirthTimeInput] = useState("");
  const [cityId, setCityId] = useState(DEFAULT_BIRTH_CITY_ID);
  const [cityPickerOpen, setCityPickerOpen] = useState(false);
  const [reading, setReading] = useState<NatalChartResult | null>(null);
  const [phase, setPhase] = useState<Phase>("spin");

  const staticVerdict = useMemo(
    () => (reading ? buildNatalChartVerdict(reading) : ""),
    [reading],
  );
  const aiContext = useMemo(
    () => ({ birthDate: birthDateInput, birthTime: birthTimeInput, cityId }),
    [birthDateInput, birthTimeInput, cityId],
  );
  const ai = useAiReadingText({
    readingId: ASTRO_NATAL_READING_ID,
    active: open && step === "reading" && Boolean(reading),
    context: aiContext,
    fallback: staticVerdict,
  });

  const prep = useReadingPreparation({
    active: open && step === "reading" && Boolean(reading),
    dataReady: ai.ready,
  });

  const verdict = ai.text;
  const { displayed, done } = useTypewriter(verdict, phase === "reveal", 20);
  const isComplete = phase === "reveal" && done;

  const buildResult = useCallback(() => {
    if (!reading) {
      return null;
    }

    return buildAstroNatalResult(reading, ai.text);
  }, [reading, ai.text]);

  usePersistPractice({
    readingId: ASTRO_NATAL_READING_ID,
    isComplete,
    buildResult,
    enabled: open && step === "reading",
  });

  const canSubmit = isValidNatalInput(birthDateInput, birthTimeInput, cityId);
  const selectedCity =
    BIRTH_CITIES.find((city) => city.id === cityId) ?? BIRTH_CITIES[0]!;
  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    setOverlayOpen(open);

    return () => {
      setOverlayOpen(false);
    };
  }, [open, setOverlayOpen]);

  useEffect(() => {
    setReadingOpen(open && step === "reading");

    return () => {
      setReadingOpen(false);
    };
  }, [open, step, setReadingOpen]);

  useEffect(() => {
    if (!open) {
      setStep("birthdata");
      setBirthDateInput("");
      setBirthTimeInput("");
      setCityId(DEFAULT_BIRTH_CITY_ID);
      setCityPickerOpen(false);
      setReading(null);
      setPhase("spin");
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open || step !== "reading" || !reading || !prep.animationStarted) {
      return;
    }

    setPhase("spin");

    const alignTimer = window.setTimeout(() => setPhase("align"), 900);
    const glowTimer = window.setTimeout(() => setPhase("glow"), 2200);
    const revealTimer = window.setTimeout(() => setPhase("reveal"), 3600);

    return () => {
      window.clearTimeout(alignTimer);
      window.clearTimeout(glowTimer);
      window.clearTimeout(revealTimer);
    };
  }, [open, step, reading, prep.animationStarted]);

  const handleSubmitBirthData = () => {
    const result = performNatalChartReading(
      birthDateInput,
      birthTimeInput,
      cityId,
    );

    if (!result) {
      return;
    }

    setReading(result);
    setStep("reading");
  };

  const handleBackToBirthData = () => {
    setStep("birthdata");
    setReading(null);
    setPhase("spin");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[110] flex flex-col overflow-hidden bg-background px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-[calc(1rem+env(safe-area-inset-top))] md:pt-24"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="mx-auto flex min-h-0 w-full max-w-lg flex-1 flex-col">
            <div className="mb-5 flex shrink-0 items-center justify-between md:hidden">
              <div>
                <p className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase">
                  Астрология · Натальная карта
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold tracking-wide">
                  <span className="mystic-gradient-text">
                    {step === "birthdata" ? "Момент рождения" : "Карта рождения"}
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/20 text-gold/70 transition-colors hover:border-gold/40 hover:text-gold"
                aria-label="Закрыть"
              >
                ✕
              </button>
            </div>

            <div className="scroll-invisible-web min-h-0 flex-1 overflow-y-auto overscroll-contain">
              {step === "birthdata" ? (
                <div className="flex min-h-full flex-col justify-center py-2">
                  <label
                    htmlFor="natal-birthdate"
                    className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase"
                  >
                    Дата рождения
                  </label>
                  <input
                    id="natal-birthdate"
                    type="date"
                    value={birthDateInput}
                    max={today}
                    min="1900-01-01"
                    onChange={(event) => setBirthDateInput(event.target.value)}
                    className="mt-3 w-full rounded-2xl mystic-border bg-purple-deep/30 px-4 py-4 font-body text-base text-foreground focus:border-gold/40 focus:outline-none [color-scheme:dark]"
                  />

                  <label
                    htmlFor="natal-birthtime"
                    className="mt-4 font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase"
                  >
                    Время рождения
                  </label>
                  <input
                    id="natal-birthtime"
                    type="time"
                    value={birthTimeInput}
                    onChange={(event) => setBirthTimeInput(event.target.value)}
                    className="mt-3 w-full rounded-2xl mystic-border bg-purple-deep/30 px-4 py-4 font-body text-base text-foreground focus:border-gold/40 focus:outline-none [color-scheme:dark]"
                  />

                  <label
                    id="natal-city-label"
                    className="mt-4 font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase"
                  >
                    Место рождения
                  </label>

                  <button
                    type="button"
                    aria-labelledby="natal-city-label"
                    onClick={() => setCityPickerOpen(true)}
                    className="mt-3 flex w-full items-center justify-between rounded-2xl mystic-border bg-purple-deep/30 px-4 py-4 text-left font-body text-base text-foreground transition-colors hover:border-gold/40 md:hidden"
                  >
                    <span>{selectedCity.name}</span>
                    <span className="font-display text-xs tracking-widest text-gold/55 uppercase">
                      Выбрать
                    </span>
                  </button>

                  <select
                    id="natal-city"
                    value={cityId}
                    aria-labelledby="natal-city-label"
                    onChange={(event) => setCityId(event.target.value)}
                    className="mt-3 hidden w-full rounded-2xl mystic-border bg-purple-deep/30 px-4 py-4 font-body text-base text-foreground focus:border-gold/40 focus:outline-none md:block"
                  >
                    {BIRTH_CITIES.map((city) => (
                      <option key={city.id} value={city.id} className="bg-purple-deep">
                        {city.name}
                      </option>
                    ))}
                  </select>

                  <BirthCityPickerModal
                    open={cityPickerOpen}
                    cityId={cityId}
                    onClose={() => setCityPickerOpen(false)}
                    onSelect={setCityId}
                  />

                  <p className="mt-3 text-sm text-foreground/45">
                    По дате, времени и месту рассчитаем Солнце, Луну, Асцендент
                    и ключевые аспекты между ними.
                  </p>

                  <button
                    type="button"
                    disabled={!canSubmit}
                    onClick={handleSubmitBirthData}
                    className={`mt-6 w-full rounded-full px-6 py-3.5 font-display text-sm tracking-widest uppercase transition-all ${
                      canSubmit
                        ? "bg-gradient-to-r from-gold/90 to-gold-light/90 text-purple-deep glow-gold hover:from-gold hover:to-gold-light"
                        : "cursor-not-allowed border border-gold/35 bg-purple-deep/40 text-gold/50"
                    }`}
                  >
                    Построить карту
                  </button>
                </div>
              ) : (
                reading && (
                  <div className="pb-2">
                    <motion.p
                      className="mb-4 text-center font-display text-[10px] tracking-[0.35em] text-gold/60 uppercase"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: phase === "spin" ? 0 : 1 }}
                    >
                      {reading.formattedBirthDate} · {reading.formattedBirthTime} ·{" "}
                      {reading.birthPlace}
                    </motion.p>

                    {prep.isPreparing ? (
                      <div className="flex min-h-[280px] flex-col items-center justify-center">
                        <ReadingPreparation
                          practice="astrology"
                          stage={prep.prepStage}
                          waitingForResponse={prep.waitingForResponse}
                        />
                      </div>
                    ) : (
                      <>
                        <NatalChartVisual reading={reading} phase={phase} />

                        <motion.p
                          className="mt-4 text-center font-display text-[10px] tracking-[0.35em] text-foreground/45 uppercase"
                          animate={{ opacity: phase === "align" || phase === "glow" ? 1 : 0 }}
                        >
                          {phase === "align" && "Колесо находит положение…"}
                          {phase === "glow" && "Светила встают на места…"}
                        </motion.p>
                      </>
                    )}

                    <motion.div
                      className="mt-4 min-h-[160px] rounded-2xl mystic-border px-5 py-4"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{
                        opacity: phase === "reveal" ? 1 : 0,
                        y: phase === "reveal" ? 0 : 16,
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      <p className="font-display text-[10px] tracking-[0.35em] text-gold/70 uppercase">
                        Твоё небо в момент рождения
                      </p>
                      <p className="mt-3 min-h-[5rem] whitespace-pre-line text-base leading-relaxed text-foreground/80 md:text-lg">
                        {displayed}
                        {phase === "reveal" && !done && (
                          <span className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-gold/80 align-middle" />
                        )}
                      </p>
                    </motion.div>

                    <ReadingContinueButton
                      show={phase === "reveal" && done}
                      onContinue={onClose}
                    />

                    <button
                      type="button"
                      onClick={handleBackToBirthData}
                      className="mt-4 w-full rounded-full border border-gold/25 px-6 py-3 font-display text-xs tracking-widest text-gold/75 uppercase transition-colors hover:border-gold/45 hover:text-gold md:hidden"
                    >
                      Другие данные
                    </button>
                  </div>
                )
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
