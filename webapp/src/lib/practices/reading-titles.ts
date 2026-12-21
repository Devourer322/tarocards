const titles: Record<string, { en: string; ru: string }> = {
  "tarot-daily": { en: "Daily card", ru: "Карта дня" },
  "tarot-three": { en: "Three cards", ru: "Три карты" },
  "tarot-yes-no": { en: "Yes or no", ru: "Да или нет" },
  "tarot-relationship": { en: "Relationships", ru: "На отношения" },
  "tarot-celtic": { en: "Celtic cross", ru: "Кельтский крест" },
  "num-daily": { en: "Number of the day", ru: "Число дня" },
  "num-destiny": { en: "Life path", ru: "Число судьбы" },
  "num-soul": { en: "Soul number", ru: "Число души" },
  "num-personality": { en: "Personality number", ru: "Число личности" },
  "num-compatibility": { en: "Numerology compatibility", ru: "Совместимость" },
  "astro-today": { en: "Today", ru: "Прогноз на сегодня" },
  "astro-week": { en: "This week", ru: "Прогноз на неделю" },
  "astro-month": { en: "This month", ru: "Прогноз на месяц" },
  "astro-moon": { en: "Moon calendar", ru: "Лунный календарь" },
  "astro-compatibility": { en: "Sign compatibility", ru: "Совместимость знаков" },
  "astro-natal": { en: "Natal chart", ru: "Натальная карта" },
  "rune-daily": { en: "Rune of the day", ru: "Руна дня" },
  "rune-three": { en: "Three runes", ru: "Три руны" },
  "rune-question": { en: "Rune question", ru: "Расклад на вопрос" },
};

export function getReadingTitle(
  practiceId: string,
  locale: "en" | "ru",
): string {
  const entry = titles[practiceId];
  if (entry) {
    return entry[locale];
  }

  return practiceId;
}