"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { FloatingSymbol } from "@/components/ui/FloatingSymbol";
import { MysticButton } from "@/components/ui/MysticButton";
import { PracticePickerModal } from "@/components/ui/PracticePickerModal";
import { OverlayDismissBridge } from "@/components/layout/OverlayDismissBridge";
import { PracticePickerBridge } from "@/components/layout/PracticePickerBridge";
import { DailyCardReading } from "@/components/tarot/DailyCardReading";
import { ThreeCardReading } from "@/components/tarot/ThreeCardReading";
import { YesNoReading } from "@/components/tarot/YesNoReading";
import { RelationshipReading } from "@/components/tarot/RelationshipReading";
import { CelticCrossReading } from "@/components/tarot/CelticCrossReading";
import { DailyNumberReading } from "@/components/numerology/DailyNumberReading";
import { DestinyNumberReading } from "@/components/numerology/DestinyNumberReading";
import { SoulNumberReading } from "@/components/numerology/SoulNumberReading";
import { PersonalityNumberReading } from "@/components/numerology/PersonalityNumberReading";
import { CompatibilityNumberReading } from "@/components/numerology/CompatibilityNumberReading";
import { TodayForecastReading } from "@/components/astrology/TodayForecastReading";
import { WeekForecastReading } from "@/components/astrology/WeekForecastReading";
import { MonthForecastReading } from "@/components/astrology/MonthForecastReading";
import { MoonCalendarReading } from "@/components/astrology/MoonCalendarReading";
import { SignCompatibilityReading } from "@/components/astrology/SignCompatibilityReading";
import { NatalChartReading } from "@/components/astrology/NatalChartReading";
import { DailyRuneReading } from "@/components/runes/DailyRuneReading";
import { ThreeRuneReading } from "@/components/runes/ThreeRuneReading";
import { QuestionRuneReading } from "@/components/runes/QuestionRuneReading";
import { TAROT_CARD_COUNT } from "@/lib/tarot/cards";
import type { PracticeId } from "@/lib/practices";
import { useUserStore } from "@/store/user";

const floatingSymbols = ["☽", "☉", "✦", "∞", "♃", "☿", "✧"];

const heroStats = [
  `${TAROT_CARD_COUNT} карт`,
  "9 чисел",
  "12 знаков",
  "24 руны",
] as const;

export function Hero() {
  const user = useUserStore((state) => state.user);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerInitialPractice, setPickerInitialPractice] = useState<
    PracticeId | undefined
  >();
  const [queuedReadingId, setQueuedReadingId] = useState<string | null>(null);
  const [dailyCardOpen, setDailyCardOpen] = useState(false);
  const [threeCardOpen, setThreeCardOpen] = useState(false);
  const [yesNoOpen, setYesNoOpen] = useState(false);
  const [relationshipOpen, setRelationshipOpen] = useState(false);
  const [celticCrossOpen, setCelticCrossOpen] = useState(false);
  const [dailyNumberOpen, setDailyNumberOpen] = useState(false);
  const [destinyNumberOpen, setDestinyNumberOpen] = useState(false);
  const [soulNumberOpen, setSoulNumberOpen] = useState(false);
  const [personalityNumberOpen, setPersonalityNumberOpen] = useState(false);
  const [compatibilityNumberOpen, setCompatibilityNumberOpen] = useState(false);
  const [todayForecastOpen, setTodayForecastOpen] = useState(false);
  const [weekForecastOpen, setWeekForecastOpen] = useState(false);
  const [monthForecastOpen, setMonthForecastOpen] = useState(false);
  const [moonCalendarOpen, setMoonCalendarOpen] = useState(false);
  const [signCompatibilityOpen, setSignCompatibilityOpen] = useState(false);
  const [natalChartOpen, setNatalChartOpen] = useState(false);
  const [dailyRuneOpen, setDailyRuneOpen] = useState(false);
  const [threeRuneOpen, setThreeRuneOpen] = useState(false);
  const [questionRuneOpen, setQuestionRuneOpen] = useState(false);

  const handleStart = (readingId: string) => {
    setQueuedReadingId(readingId);
  };

  const handlePickerExited = () => {
    if (queuedReadingId === "tarot-daily") {
      setDailyCardOpen(true);
    }

    if (queuedReadingId === "tarot-three") {
      setThreeCardOpen(true);
    }

    if (queuedReadingId === "tarot-yes-no") {
      setYesNoOpen(true);
    }

    if (queuedReadingId === "tarot-relationship") {
      setRelationshipOpen(true);
    }

    if (queuedReadingId === "tarot-celtic") {
      setCelticCrossOpen(true);
    }

    if (queuedReadingId === "num-daily") {
      setDailyNumberOpen(true);
    }

    if (queuedReadingId === "num-destiny") {
      setDestinyNumberOpen(true);
    }

    if (queuedReadingId === "num-soul") {
      setSoulNumberOpen(true);
    }

    if (queuedReadingId === "num-personality") {
      setPersonalityNumberOpen(true);
    }

    if (queuedReadingId === "num-compatibility") {
      setCompatibilityNumberOpen(true);
    }

    if (queuedReadingId === "astro-today") {
      setTodayForecastOpen(true);
    }

    if (queuedReadingId === "astro-week") {
      setWeekForecastOpen(true);
    }

    if (queuedReadingId === "astro-month") {
      setMonthForecastOpen(true);
    }

    if (queuedReadingId === "astro-moon") {
      setMoonCalendarOpen(true);
    }

    if (queuedReadingId === "astro-compatibility") {
      setSignCompatibilityOpen(true);
    }

    if (queuedReadingId === "astro-natal") {
      setNatalChartOpen(true);
    }

    if (queuedReadingId === "rune-daily") {
      setDailyRuneOpen(true);
    }

    if (queuedReadingId === "rune-three") {
      setThreeRuneOpen(true);
    }

    if (queuedReadingId === "rune-question") {
      setQuestionRuneOpen(true);
    }

    setQueuedReadingId(null);
  };

  const dismissAllOverlays = useCallback(() => {
    useUserStore.getState().setAuthModalOpen(false);
    useUserStore.getState().setPracticeLimitModalOpen(false);
    setPickerOpen(false);
    setPickerInitialPractice(undefined);
    setQueuedReadingId(null);
    setDailyCardOpen(false);
    setThreeCardOpen(false);
    setYesNoOpen(false);
    setRelationshipOpen(false);
    setCelticCrossOpen(false);
    setDailyNumberOpen(false);
    setDestinyNumberOpen(false);
    setSoulNumberOpen(false);
    setPersonalityNumberOpen(false);
    setCompatibilityNumberOpen(false);
    setTodayForecastOpen(false);
    setWeekForecastOpen(false);
    setMonthForecastOpen(false);
    setMoonCalendarOpen(false);
    setSignCompatibilityOpen(false);
    setNatalChartOpen(false);
    setDailyRuneOpen(false);
    setThreeRuneOpen(false);
    setQuestionRuneOpen(false);
  }, []);

  const openPracticePicker = useCallback((practiceId?: PracticeId) => {
    setPickerInitialPractice(practiceId);
    setPickerOpen(true);
  }, []);

  const closePracticePicker = useCallback(() => {
    setPickerOpen(false);
    setPickerInitialPractice(undefined);
  }, []);

  return (
    <>
      <OverlayDismissBridge onDismiss={dismissAllOverlays} />
      <PracticePickerBridge onOpen={openPracticePicker} />
      <section className="relative flex flex-1 min-h-0 items-center justify-center overflow-hidden px-6 pb-20 md:min-h-screen md:flex-none md:pb-0 md:pt-24">
      {floatingSymbols.map((symbol, i) => (
        <FloatingSymbol
          key={symbol}
          symbol={symbol}
          delay={i * 0.7}
          duration={5 + i * 0.5}
          className="absolute text-4xl md:text-6xl"
          style={{
            left: `${10 + i * 12}%`,
            top: `${15 + (i % 3) * 25}%`,
          }}
        />
      ))}

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8 inline-block"
        >
          <motion.div
            className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-gold/30 bg-purple-deep/50 glow-gold"
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          >
            <span className="font-display text-4xl text-gold">☽</span>
          </motion.div>
        </motion.div>

        <motion.p
          className="mb-4 hidden font-display text-xs tracking-[0.4em] text-gold/70 uppercase md:block"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Портал мистических практик
        </motion.p>

        <motion.h1
          className="font-display text-5xl leading-tight font-semibold tracking-wide md:text-7xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <span className="mystic-gradient-text animate-shimmer">
            Узнай, что шепчут
          </span>
          <br />
          <span className="text-foreground">звёзды и карты</span>
        </motion.h1>

        <motion.p
          className="mx-auto mt-6 hidden max-w-2xl text-xl leading-relaxed text-foreground/70 md:block md:text-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          Таро, нумерология, астрология и руны — древние инструменты
          для тех, кто ищет ответы в тишине вселенной
        </motion.p>

        <motion.div
          className="mt-8 flex flex-col items-center justify-center gap-4 md:mt-10 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          <div className="flex w-full max-w-[280px] flex-col items-center md:w-auto md:max-w-none">
            <MysticButton
              onClick={() => useUserStore.getState().requestPracticeAccess()}
              className="w-full rounded-full py-4 text-base font-semibold shadow-[0_0_30px_rgba(201,162,39,0.35)] md:w-auto md:rounded-none md:py-3 md:text-sm md:font-normal md:shadow-none"
            >
              Получить расклад
            </MysticButton>
            {user && (
              <p className="mt-3 font-display text-xs tracking-widest text-gold/70 uppercase">
                Доступно раскладов: {user.availablePractice}
              </p>
            )}
          </div>
        </motion.div>

        <motion.div
          className="mt-16 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-foreground/40 md:gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
        >
          {heroStats.map((item) => (
            <span
              key={item}
              className="font-display text-xs tracking-widest uppercase"
            >
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="font-display text-xs tracking-widest text-gold/40 uppercase">
          ↓
        </span>
      </motion.div>
    </section>

      <PracticePickerModal
        open={pickerOpen}
        initialPractice={pickerInitialPractice}
        onClose={closePracticePicker}
        onStart={handleStart}
        onExited={handlePickerExited}
      />

      <DailyCardReading
        open={dailyCardOpen}
        onClose={() => setDailyCardOpen(false)}
      />

      <ThreeCardReading
        open={threeCardOpen}
        onClose={() => setThreeCardOpen(false)}
      />

      <YesNoReading
        open={yesNoOpen}
        onClose={() => setYesNoOpen(false)}
      />

      <RelationshipReading
        open={relationshipOpen}
        onClose={() => setRelationshipOpen(false)}
      />

      <CelticCrossReading
        open={celticCrossOpen}
        onClose={() => setCelticCrossOpen(false)}
      />

      <DailyNumberReading
        open={dailyNumberOpen}
        onClose={() => setDailyNumberOpen(false)}
      />

      <DestinyNumberReading
        open={destinyNumberOpen}
        onClose={() => setDestinyNumberOpen(false)}
      />

      <SoulNumberReading
        open={soulNumberOpen}
        onClose={() => setSoulNumberOpen(false)}
      />

      <PersonalityNumberReading
        open={personalityNumberOpen}
        onClose={() => setPersonalityNumberOpen(false)}
      />

      <CompatibilityNumberReading
        open={compatibilityNumberOpen}
        onClose={() => setCompatibilityNumberOpen(false)}
      />

      <TodayForecastReading
        open={todayForecastOpen}
        onClose={() => setTodayForecastOpen(false)}
      />

      <WeekForecastReading
        open={weekForecastOpen}
        onClose={() => setWeekForecastOpen(false)}
      />

      <MonthForecastReading
        open={monthForecastOpen}
        onClose={() => setMonthForecastOpen(false)}
      />

      <MoonCalendarReading
        open={moonCalendarOpen}
        onClose={() => setMoonCalendarOpen(false)}
      />

      <SignCompatibilityReading
        open={signCompatibilityOpen}
        onClose={() => setSignCompatibilityOpen(false)}
      />

      <NatalChartReading
        open={natalChartOpen}
        onClose={() => setNatalChartOpen(false)}
      />

      <DailyRuneReading
        open={dailyRuneOpen}
        onClose={() => setDailyRuneOpen(false)}
      />

      <ThreeRuneReading
        open={threeRuneOpen}
        onClose={() => setThreeRuneOpen(false)}
      />

      <QuestionRuneReading
        open={questionRuneOpen}
        onClose={() => setQuestionRuneOpen(false)}
      />
    </>
  );
}
