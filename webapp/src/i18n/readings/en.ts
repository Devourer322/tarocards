import type { ReadingsUiMessages } from "@/i18n/readings/types";
import { readingScreensEn } from "@/i18n/readings/screens-en";

export const readingsUiEn: ReadingsUiMessages = {
  common: {
    close: "Close",
    closeCityPicker: "Close city picker",
    continue: "Continue",
    birthDate: "Birth date",
    birthTime: "Birth time",
    birthPlace: "Place of birth",
    selectCity: "Select",
    pickCityTitle: "Place of birth",
    pickCityHeadline: "Choose a city",
    name: "Name",
    nameFull: "Full name",
    namePlaceholder: "First and last name",
    firstPerson: "First person",
    secondPerson: "Second person",
    meaningLabel: "What it means",
    interpretation: "Interpretation",
    question: "Question",
    yourQuestion: "Your question",
    cardBackAlt: "Card back",
    soulLine: "soul {soul} · personality {personality}",
    nameExample: "E.g. Jane Doe",
  },
  preparation: {
    waiting: "Listening for the universe…",
    stages: {
      tarot: [
        "Laying out the cards…",
        "Reading the deck's symbols…",
        "Preparing your message…",
      ],
      numerology: [
        "Calculating numbers…",
        "Tuning vibrations…",
        "Preparing your message…",
      ],
      astrology: [
        "Watching the stars…",
        "Connecting constellations…",
        "Preparing your forecast…",
      ],
      runes: [
        "Drawing runes…",
        "Reading ancient signs…",
        "Preparing your message…",
      ],
    },
  },
  screens: readingScreensEn,
};