import { formatForecastDate } from "@/lib/astrology/zodiac";

export type MoonPhaseId =
  | "new_moon"
  | "waxing_crescent"
  | "first_quarter"
  | "waxing_gibbous"
  | "full_moon"
  | "waning_gibbous"
  | "last_quarter"
  | "waning_crescent";

export type MoonCalendarResult = {
  formattedDate: string;
  phaseId: MoonPhaseId;
  phaseName: string;
  symbol: string;
  illumination: number;
  waxing: boolean;
  mood: string;
  goodFor: string;
  avoid: string;
  energy: string;
  advice: string;
};

const SYNODIC_MONTH = 29.530588853;
const REFERENCE_NEW_MOON_MS = Date.UTC(2000, 0, 6, 18, 14, 0);

type MoonPhaseProfile = {
  id: MoonPhaseId;
  name: string;
  symbol: string;
  mood: string;
  goodFor: string;
  avoid: string;
  energy: string;
  advice: string;
};

const MOON_PHASES: MoonPhaseProfile[] = [
  {
    id: "new_moon",
    name: "Новолуние",
    symbol: "🌑",
    mood: "тихая пауза и внутреннее обновление",
    goodFor: "планирование, медитация, начало нового цикла без суеты",
    avoid: "громких запусков, импульсивных решений и перегруза",
    energy: "низкая, но глубокая — лучше беречь силы",
    advice: "Запиши намерения на месяц — луна поддерживает тихий старт.",
  },
  {
    id: "waxing_crescent",
    name: "Растущий серп",
    symbol: "🌒",
    mood: "осторожный оптимизм и первые импульсы",
    goodFor: "первых шагов, обучения, мягкого продвижения идей",
    avoid: "давления на результат и спешки с крупными обязательствами",
    energy: "нарастающая — направляй её в одно важное дело",
    advice: "Делай маленькие шаги каждый день — рост уже начался.",
  },
  {
    id: "first_quarter",
    name: "Первая четверть",
    symbol: "🌓",
    mood: "решительность и лёгкое напряжение выбора",
    goodFor: "действий, преодоления препятствий, честных разговоров",
    avoid: "откладывания и попыток угодить всем сразу",
    energy: "активная — используй для конкретных решений",
    advice: "Если что-то тормозит — убери лишнее, а не силу воли.",
  },
  {
    id: "waxing_gibbous",
    name: "Растущая луна",
    symbol: "🌔",
    mood: "сосредоточенность и доводка до совершенства",
    goodFor: "улучшений, доработки, подготовки к финалу",
    avoid: "перфекционизма, который парализует, и лишней критики",
    energy: "собранная — хороша для деталей и системности",
    advice: "Подтяни слабые места — скоро наступит время проявления.",
  },
  {
    id: "full_moon",
    name: "Полнолуние",
    symbol: "🌕",
    mood: "яркость чувств и обострённая интуиция",
    goodFor: "завершений, благодарности, откровенных разговоров",
    avoid: "драмы, резких ультиматумов и переутомления",
    energy: "пиковая — направляй в осознанность, а не в конфликт",
    advice: "Отпусти то, что созрело — полнолуние освещает правду.",
  },
  {
    id: "waning_gibbous",
    name: "Убывающая луна",
    symbol: "🌖",
    mood: "благодарность и мягкое отпускание",
    goodFor: "анализа, обмена опытом, щедрости и поддержки других",
    avoid: "новых крупных стартов и цепляния за устаревшее",
    energy: "спокойная — хороша для осмысления пройденного",
    advice: "Поделись тем, чему научился — это закрепит результат.",
  },
  {
    id: "last_quarter",
    name: "Последняя четверть",
    symbol: "🌗",
    mood: "пересмотр и внутренняя честность",
    goodFor: "расхламления, завершения дел, пересмотра привычек",
    avoid: "новых обязательств и самообвинения",
    energy: "освобождающая — лучше завершать, чем начинать",
    advice: "Спроси себя: что больше не служит — и отпусти без драмы.",
  },
  {
    id: "waning_crescent",
    name: "Убывающий серп",
    symbol: "🌘",
    mood: "усталость цикла и потребность в тишине",
    goodFor: "отдыха, сна, восстановления, прощения",
    avoid: "интенсивной социальной нагрузки и жёстких дедлайнов",
    energy: "уходящая — береги ресурс перед новым циклом",
    advice: "Побудь наедине с собой — следующий рост уже близко.",
  },
];

function getMoonAgeDays(date: Date): number {
  const days = (date.getTime() - REFERENCE_NEW_MOON_MS) / 86400000;

  return ((days % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH;
}

function getPhaseProfile(age: number): MoonPhaseProfile {
  const phaseIndex = Math.min(
    MOON_PHASES.length - 1,
    Math.floor((age / SYNODIC_MONTH) * MOON_PHASES.length),
  );

  return MOON_PHASES[phaseIndex]!;
}

export function getMoonIllumination(age: number): number {
  const phaseAngle = (age / SYNODIC_MONTH) * 2 * Math.PI;

  return (1 - Math.cos(phaseAngle)) / 2;
}

export function isMoonWaxing(age: number): boolean {
  return age < SYNODIC_MONTH / 2;
}

export function getMoonShadowOffset(illumination: number, waxing: boolean): number {
  const center = 50;
  const radius = 38;

  if (illumination <= 0.02) {
    return center;
  }

  if (illumination >= 0.98) {
    return waxing ? center - radius * 2.4 : center + radius * 2.4;
  }

  const distance = (1 - illumination) * radius * 2.1;

  return waxing ? center - distance : center + distance;
}

export function getMoonCalendar(date = new Date()): MoonCalendarResult {
  const age = getMoonAgeDays(date);
  const profile = getPhaseProfile(age);
  const illumination = getMoonIllumination(age);
  const waxing = isMoonWaxing(age);

  return {
    formattedDate: formatForecastDate(date),
    phaseId: profile.id,
    phaseName: profile.name,
    symbol: profile.symbol,
    illumination,
    waxing,
    mood: profile.mood,
    goodFor: profile.goodFor,
    avoid: profile.avoid,
    energy: profile.energy,
    advice: profile.advice,
  };
}

export function buildMoonCalendarVerdict(result: MoonCalendarResult): string {
  const illuminationPercent = Math.round(result.illumination * 100);

  return [
    `${result.symbol} ${result.phaseName} · ${result.formattedDate}`,
    `Освещённость: ${illuminationPercent}% · ${result.waxing ? "растущая" : "убывающая"} луна`,
    "",
    `Настроение дня: ${result.mood}.`,
    "",
    `Благоприятно: ${result.goodFor}.`,
    "",
    `Лучше избегать: ${result.avoid}.`,
    "",
    `Энергия: ${result.energy}.`,
    "",
    `Совет луны: ${result.advice}`,
  ].join("\n");
}

export const MOON_PHASE_SEQUENCE = MOON_PHASES.map((phase, index) => ({
  id: phase.id,
  illumination: getMoonIllumination(
    (index + 0.5) * (SYNODIC_MONTH / MOON_PHASES.length),
  ),
  waxing: index < 4,
}));
