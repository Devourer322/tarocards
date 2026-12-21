"use client";

import { useCallback, useEffect, useState } from "react";
import { PracticePickerBridge } from "@/components/layout/PracticePickerBridge";
import { OverlayDismissBridge } from "@/components/layout/OverlayDismissBridge";
import { PracticePickerModal } from "@/components/ui/PracticePickerModal";
import { CelticCrossReading } from "@/components/tarot/CelticCrossReading";
import { DailyCardReading } from "@/components/tarot/DailyCardReading";
import { RelationshipReading } from "@/components/tarot/RelationshipReading";
import { ThreeCardReading } from "@/components/tarot/ThreeCardReading";
import { YesNoReading } from "@/components/tarot/YesNoReading";
import { CompatibilityNumberReading } from "@/components/numerology/CompatibilityNumberReading";
import { DailyNumberReading } from "@/components/numerology/DailyNumberReading";
import { DestinyNumberReading } from "@/components/numerology/DestinyNumberReading";
import { PersonalityNumberReading } from "@/components/numerology/PersonalityNumberReading";
import { SoulNumberReading } from "@/components/numerology/SoulNumberReading";
import { DailyRuneReading } from "@/components/runes/DailyRuneReading";
import { QuestionRuneReading } from "@/components/runes/QuestionRuneReading";
import { ThreeRuneReading } from "@/components/runes/ThreeRuneReading";
import { MoonCalendarReading } from "@/components/astrology/MoonCalendarReading";
import { MonthForecastReading } from "@/components/astrology/MonthForecastReading";
import { NatalChartReading } from "@/components/astrology/NatalChartReading";
import { SignCompatibilityReading } from "@/components/astrology/SignCompatibilityReading";
import { TodayForecastReading } from "@/components/astrology/TodayForecastReading";
import { WeekForecastReading } from "@/components/astrology/WeekForecastReading";
import {
  E2E_OPEN_PICKER_EVENT,
  type E2EOpenPickerDetail,
} from "@/lib/e2e/practice-picker-event";
import type { PracticeId } from "@/lib/practices";
import { registerDirectReadingHandler, useUserStore } from "@/store/user";

export function HomeTarotOrchestrator() {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerInitialPractice, setPickerInitialPractice] = useState<
    PracticeId | undefined
  >();
  const [queuedReadingId, setQueuedReadingId] = useState<string | null>(null);
  const [dailyOpen, setDailyOpen] = useState(false);
  const [threeOpen, setThreeOpen] = useState(false);
  const [yesNoOpen, setYesNoOpen] = useState(false);
  const [relationshipOpen, setRelationshipOpen] = useState(false);
  const [celticOpen, setCelticOpen] = useState(false);
  const [numDailyOpen, setNumDailyOpen] = useState(false);
  const [numDestinyOpen, setNumDestinyOpen] = useState(false);
  const [numSoulOpen, setNumSoulOpen] = useState(false);
  const [numPersonalityOpen, setNumPersonalityOpen] = useState(false);
  const [numCompatibilityOpen, setNumCompatibilityOpen] = useState(false);
  const [runeDailyOpen, setRuneDailyOpen] = useState(false);
  const [runeThreeOpen, setRuneThreeOpen] = useState(false);
  const [runeQuestionOpen, setRuneQuestionOpen] = useState(false);
  const [astroTodayOpen, setAstroTodayOpen] = useState(false);
  const [astroWeekOpen, setAstroWeekOpen] = useState(false);
  const [astroMonthOpen, setAstroMonthOpen] = useState(false);
  const [astroMoonOpen, setAstroMoonOpen] = useState(false);
  const [astroCompatibilityOpen, setAstroCompatibilityOpen] = useState(false);
  const [astroNatalOpen, setAstroNatalOpen] = useState(false);

  const dismissAll = useCallback(() => {
    useUserStore.getState().setAuthModalOpen(false);
    useUserStore.getState().setPracticeLimitModalOpen(false);
    setPickerOpen(false);
    setPickerInitialPractice(undefined);
    setQueuedReadingId(null);
    setDailyOpen(false);
    setThreeOpen(false);
    setYesNoOpen(false);
    setRelationshipOpen(false);
    setCelticOpen(false);
    setNumDailyOpen(false);
    setNumDestinyOpen(false);
    setNumSoulOpen(false);
    setNumPersonalityOpen(false);
    setNumCompatibilityOpen(false);
    setRuneDailyOpen(false);
    setRuneThreeOpen(false);
    setRuneQuestionOpen(false);
    setAstroTodayOpen(false);
    setAstroWeekOpen(false);
    setAstroMonthOpen(false);
    setAstroMoonOpen(false);
    setAstroCompatibilityOpen(false);
    setAstroNatalOpen(false);
  }, []);

  const openPicker = useCallback((practiceId?: PracticeId) => {
    setPickerInitialPractice(practiceId);
    setPickerOpen(true);
  }, []);

  const handleStart = (readingId: string) => {
    setQueuedReadingId(readingId);
    setPickerOpen(false);
  };

  const openReadingById = useCallback((readingId: string) => {
    if (readingId === "tarot-daily") setDailyOpen(true);
    if (readingId === "tarot-three") setThreeOpen(true);
    if (readingId === "tarot-yes-no") setYesNoOpen(true);
    if (readingId === "tarot-relationship") setRelationshipOpen(true);
    if (readingId === "tarot-celtic") setCelticOpen(true);
    if (readingId === "num-daily") setNumDailyOpen(true);
    if (readingId === "num-destiny") setNumDestinyOpen(true);
    if (readingId === "num-soul") setNumSoulOpen(true);
    if (readingId === "num-personality") setNumPersonalityOpen(true);
    if (readingId === "num-compatibility") setNumCompatibilityOpen(true);
    if (readingId === "rune-daily") setRuneDailyOpen(true);
    if (readingId === "rune-three") setRuneThreeOpen(true);
    if (readingId === "rune-question") setRuneQuestionOpen(true);
    if (readingId === "astro-today") setAstroTodayOpen(true);
    if (readingId === "astro-week") setAstroWeekOpen(true);
    if (readingId === "astro-month") setAstroMonthOpen(true);
    if (readingId === "astro-moon") setAstroMoonOpen(true);
    if (readingId === "astro-compatibility") setAstroCompatibilityOpen(true);
    if (readingId === "astro-natal") setAstroNatalOpen(true);
  }, []);

  useEffect(() => {
    registerDirectReadingHandler(openReadingById);
    return () => registerDirectReadingHandler(null);
  }, [openReadingById]);

  useEffect(() => {
    const onE2EOpenPicker = (event: Event) => {
      const detail = (event as CustomEvent<E2EOpenPickerDetail>).detail;
      openPicker(detail?.practiceId);
    };

    window.addEventListener(E2E_OPEN_PICKER_EVENT, onE2EOpenPicker);
    return () => window.removeEventListener(E2E_OPEN_PICKER_EVENT, onE2EOpenPicker);
  }, [openPicker]);

  const handlePickerExited = () => {
    if (queuedReadingId) {
      openReadingById(queuedReadingId);
    }
    setQueuedReadingId(null);
  };

  return (
    <>
      <OverlayDismissBridge onDismiss={dismissAll} />
      <PracticePickerBridge onOpen={openPicker} />
      <PracticePickerModal
        open={pickerOpen}
        initialPractice={pickerInitialPractice}
        onClose={() => {
          setPickerOpen(false);
          setPickerInitialPractice(undefined);
        }}
        onStart={handleStart}
        onExited={handlePickerExited}
      />
      <DailyCardReading open={dailyOpen} onClose={() => setDailyOpen(false)} />
      <ThreeCardReading open={threeOpen} onClose={() => setThreeOpen(false)} />
      <YesNoReading open={yesNoOpen} onClose={() => setYesNoOpen(false)} />
      <RelationshipReading
        open={relationshipOpen}
        onClose={() => setRelationshipOpen(false)}
      />
      <CelticCrossReading open={celticOpen} onClose={() => setCelticOpen(false)} />
      <DailyNumberReading open={numDailyOpen} onClose={() => setNumDailyOpen(false)} />
      <DestinyNumberReading
        open={numDestinyOpen}
        onClose={() => setNumDestinyOpen(false)}
      />
      <SoulNumberReading open={numSoulOpen} onClose={() => setNumSoulOpen(false)} />
      <PersonalityNumberReading
        open={numPersonalityOpen}
        onClose={() => setNumPersonalityOpen(false)}
      />
      <CompatibilityNumberReading
        open={numCompatibilityOpen}
        onClose={() => setNumCompatibilityOpen(false)}
      />
      <DailyRuneReading open={runeDailyOpen} onClose={() => setRuneDailyOpen(false)} />
      <ThreeRuneReading open={runeThreeOpen} onClose={() => setRuneThreeOpen(false)} />
      <QuestionRuneReading
        open={runeQuestionOpen}
        onClose={() => setRuneQuestionOpen(false)}
      />
      <TodayForecastReading
        open={astroTodayOpen}
        onClose={() => setAstroTodayOpen(false)}
      />
      <WeekForecastReading open={astroWeekOpen} onClose={() => setAstroWeekOpen(false)} />
      <MonthForecastReading
        open={astroMonthOpen}
        onClose={() => setAstroMonthOpen(false)}
      />
      <MoonCalendarReading open={astroMoonOpen} onClose={() => setAstroMoonOpen(false)} />
      <SignCompatibilityReading
        open={astroCompatibilityOpen}
        onClose={() => setAstroCompatibilityOpen(false)}
      />
      <NatalChartReading open={astroNatalOpen} onClose={() => setAstroNatalOpen(false)} />
    </>
  );
}

/** Глобальный orchestrator всех 19 практик. */
export const HomePracticeOrchestrator = HomeTarotOrchestrator;
