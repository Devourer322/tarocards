import type { ReadingPractice } from "@/lib/reading/preparation";
import type { ImplementedReadingId } from "@/lib/practices/implemented-readings";

export type ReadingCommonCopy = {
  close: string;
  closeCityPicker: string;
  continue: string;
  birthDate: string;
  birthTime: string;
  birthPlace: string;
  selectCity: string;
  pickCityTitle: string;
  pickCityHeadline: string;
  name: string;
  nameFull: string;
  namePlaceholder: string;
  firstPerson: string;
  secondPerson: string;
  meaningLabel: string;
  interpretation: string;
  question: string;
  yourQuestion: string;
  cardBackAlt: string;
  soulLine: string;
  nameExample: string;
};

export type ReadingPreparationCopy = {
  waiting: string;
  stages: Record<ReadingPractice, readonly string[]>;
};

export type ReadingScreenCopy = {
  eyebrow: string;
  headline?: string;
  headlineStepA?: string;
  headlineStepB?: string;
  hint?: string;
  submit?: string;
  resultLabel?: string;
  changeDate?: string;
  changeName?: string;
  changeCouple?: string;
  newSpread?: string;
  questionPlaceholder?: string;
  phaseSpin?: string;
  phaseGather?: string;
  phaseConnect?: string;
  phaseSummon?: string;
  phaseCycle?: string;
  phaseAlign?: string;
  phaseGlow?: string;
  phaseRise?: string;
  phaseScatter?: string;
  positionPast?: string;
  positionPresent?: string;
  positionFuture?: string;
  verdict?: string;
  natalHint?: string;
  buildChart?: string;
  skyAtBirth?: string;
  otherData?: string;
  coupleHint?: string;
  stonesOpening?: string;
  connectionTypeLabel?: string;
  describeSituationLabel?: string;
  focusPair?: string;
  focusCrush?: string;
  focusUncertain?: string;
  positionFeelings?: string;
  positionObstacles?: string;
  positionPerspective?: string;
  positionInfluence?: string;
  positionAnswer?: string;
  positionHint?: string;
  nameHint?: string;
  spinLabel?: string;
};

export type ReadingScreens = Record<ImplementedReadingId, ReadingScreenCopy>;

export type ReadingsUiMessages = {
  common: ReadingCommonCopy;
  preparation: ReadingPreparationCopy;
  screens: ReadingScreens;
};