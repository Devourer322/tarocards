import {
  formatForecastDate,
  getElementLabel,
  getZodiacSign,
  type ZodiacSign,
  type ZodiacSignId,
} from "@/lib/astrology/zodiac";
import {
  isValidBirthDateInput,
  parseBirthDateInput,
} from "@/lib/numerology/destiny-number";

export type MonthPhaseEntry = {
  label: string;
  range: string;
  focus: string;
};

export type MonthForecastResult = {
  sign: ZodiacSign;
  monthLabel: string;
  monthRange: string;
  headline: string;
  theme: string;
  phases: MonthPhaseEntry[];
  love: string;
  work: string;
  energy: string;
  advice: string;
};

const MONTH_NAMES = [
  "Январь",
  "Февраль",
  "Март",
  "Апрель",
  "Май",
  "Июнь",
  "Июль",
  "Август",
  "Сентябрь",
  "Октябрь",
  "Ноябрь",
  "Декабрь",
] as const;

const MONTH_PHASES = [
  { label: "Начало месяца", startDay: 1, endDay: 10 },
  { label: "Середина месяца", startDay: 11, endDay: 20 },
  { label: "Конец месяца", startDay: 21, endDay: 31 },
] as const;

const MONTH_HEADLINES = [
  "Месяц новых возможностей",
  "Месяц ясных решений",
  "Месяц мягких перемен",
  "Месяц сбора сил",
  "Месяц смелых шагов",
  "Месяц глубины и близости",
  "Месяц творческого роста",
  "Месяц материальной опоры",
];

const MONTH_THEMES = [
  "перестройка приоритетов и честность с собой",
  "новые связи, диалог и обмен идеями",
  "завершение циклов и освобождение места",
  "структура, дисциплина и долгосрочный план",
  "самовыражение, вдохновение и радость",
  "близость, доверие и эмоциональная безопасность",
  "финансы, стабильность и практичные шаги",
  "восстановление, интуиция и внутренний покой",
];

const PHASE_FOCUS_POOL = [
  "время задать направление — не спеши, но определи главное",
  "энергия на подъёме — хороший период для старта и заявок",
  "середина цикла просит баланс между амбициями и отдыхом",
  "период ясности — решения даются легче, если не откладывать",
  "финал месяца подводит итоги — закрой главное, остальное отпусти",
  "неожиданные возможности — будь открыт знакам и людям",
  "лучше двигаться последовательно, чем рывками",
  "интуиция сильнее суеты — прислушивайся к внутреннему ритму",
  "хорошее время для порядка в делах, финансах и мыслях",
  "не трать силы на споры — выбирай мягкую уверенность",
  "период щедрости — отдавай внимание, и оно вернётся",
  "сфокусируйся на одном важном направлении, а не на десяти мелочах",
];

const MONTH_LOVE: Record<ZodiacSignId, string[]> = {
  aries: [
    "Месяц усиливает страсть и прямоту — говори о желаниях и слушай ответ.",
    "В отношениях возможны всплески и примирения — это обновление, не кризис.",
  ],
  taurus: [
    "Стабильность укрепляется через ритуалы, время вместе и простую заботу.",
    "Терпение принесёт больше, чем напор — не торопи близких с выводами.",
  ],
  gemini: [
    "Разговоры — ключ месяца. Лёгкость, юмор и честность сближают.",
    "Один открытый вопрос может изменить динамику пары или симпатии.",
  ],
  cancer: [
    "Эмоции глубже обычного — береги себя и делись чувствами с тем, кому доверяешь.",
    "Дом и семья — источник силы. Создай атмосферу, где можно быть собой.",
  ],
  leo: [
    "Щедрость сердца притягивает — не скупись на тепло, признание и романтику.",
    "Жесты внимания работают сильнее слов — маленький сюрприз запомнится.",
  ],
  virgo: [
    "Забота в мелочах — язык любви месяца. Покажи чувства делом.",
    "Не требуй совершенства от себя и партнёра — принятие согревает.",
  ],
  libra: [
    "Гармония требует честного баланса «даю — получаю».",
    "Красота простых моментов важнее идеального сценария.",
  ],
  scorpio: [
    "Глубина чувств растёт — выбирай доверие вместо контроля.",
    "Старые обиды могут всплыть — отпусти то, что больше не служит.",
  ],
  sagittarius: [
    "Совместные планы и мечты согревают — говори о том, что вдохновляет.",
    "Свобода и близость совместимы — договоритесь о пространстве друг для друга.",
  ],
  capricorn: [
    "Надёжность сближает — выполненные обещания сильнее красивых слов.",
    "Сдержанность не мешает теплу — один жест в нужный момент многое скажет.",
  ],
  aquarius: [
    "Нестандартный разговор может вывести отношения на новый уровень.",
    "Дай себе и другому воздух — свобода обновляет связь.",
  ],
  pisces: [
    "Интуиция подсказывает, где нужна нежность — мягкость месяца твоя сила.",
    "Романтика в деталях: музыка, сообщение, прогулка — не пропусти знаки.",
  ],
};

const MONTH_WORK: Record<ZodiacSignId, string[]> = {
  aries: [
    "Инициатива вознаграждается — выбери один главный проект и веди его весь месяц.",
    "Смелые решения уместны, если подкреплены подготовкой и фактами.",
  ],
  taurus: [
    "Устойчивый прогресс лучше рывков — закрепляй результат по шагам.",
    "Финансы и материальные вопросы выигрывают от терпения и плана.",
  ],
  gemini: [
    "Переговоры и идеи — зона силы. Фиксируй договорённости.",
    "Две ключевые цели на месяц дадут больший эффект, чем десять мелких.",
  ],
  cancer: [
    "Спокойная обстановка повышает продуктивность — береги фокус.",
    "Интуиция в приоритетах точнее суеты.",
  ],
  leo: [
    "Проявление себя будет замечено — не прячь таланты и лидерство.",
    "Делегирование усилит результат, если доверишься команде.",
  ],
  virgo: [
    "Системность приносит плоды — разложи задачи и закрой накопившиеся хвосты.",
    "Критика полезна, когда направлена на процесс, а не на людей.",
  ],
  libra: [
    "Сотрудничество открывает возможности — ищи компромисс, выгодный всем.",
    "Порядок в пространстве и планах повышает эффективность.",
  ],
  scorpio: [
    "Глубокая работа над одним направлением принесёт больше, чем многозадачность.",
    "Скрытая информация может всплыть — используй её мудро.",
  ],
  sagittarius: [
    "Обучение, поездка или новый контакт расширят горизонты.",
    "Делись видением, но проверяй детали перед обещаниями.",
  ],
  capricorn: [
    "Стратегический шаг приблизит долгосрочную цель.",
    "Дисциплина важнее вдохновения — этого достаточно для прогресса.",
  ],
  aquarius: [
    "Нестандартное решение выделит тебя — предлагай новое смело.",
    "Контакты вне привычного круга принесут свежие идеи.",
  ],
  pisces: [
    "Творческий подход откроет застрявшие задачи.",
    "Мягкость не должна стоить границ — защищай своё время.",
  ],
};

const MONTH_ENERGY: Record<ZodiacSignId, string[]> = {
  aries: [
    "Энергия огня — волнами. Чередуй активность с коротким восстановлением.",
    "Движение и спорт помогают не сгорать от импульсов.",
  ],
  taurus: [
    "Ресурс растёт через ритм и предсказуемость — не ломай режим без нужды.",
    "Природа, еда и сон — твои главные источники силы.",
  ],
  gemini: [
    "Нервная система чувствительна — чередуй общение и тишину.",
    "Короткие паузы в течение дня сохранят ясность ума.",
  ],
  cancer: [
    "Эмоции влияют на тело — береги сон и домашний уют.",
    "Вода, отдых и близкие люди восстанавливают быстрее всего.",
  ],
  leo: [
    "Энергия яркая, но не бесконечная — планируй отдых без вины.",
    "Творчество и игра питают сильнее, чем бесконечная работа.",
  ],
  virgo: [
    "Перфекционизм утомляет — «достаточно хорошо» сохранит ресурс.",
    "Режим дня и питание напрямую влияют на продуктивность.",
  ],
  libra: [
    "Баланс — ключ: не жертвуй собой ради гармонии с другими.",
    "Красота и эстетика вокруг заряжают тихо, но надолго.",
  ],
  scorpio: [
    "Глубокие эмоции требуют разрядки — спорт, вода или разговор помогут.",
    "Уединение восстанавливает так же, как близость.",
  ],
  sagittarius: [
    "Энергия тянет к движению — путешествие или смена обстановки полезны.",
    "Не распыляйся на слишком много обещаний — сохрани запас.",
  ],
  capricorn: [
    "Выносливость высокая, но спина и сон нуждаются во внимании.",
    "Отдых — часть успеха, а не награда за него.",
  ],
  aquarius: [
    "Умственная нагрузка может утомить — выгружай мысли на бумагу.",
    "Нестандартный отдых заряжает лучше привычного.",
  ],
  pisces: [
    "Чувствительность усилена — береги границы и время наедине с собой.",
    "Медитация, музыка и сон — твои главные батарейки.",
  ],
};

const MONTH_ADVICE: Record<ZodiacSignId, string[]> = {
  aries: [
    "Выбери одну смелую цель на месяц — и возвращайся к ней каждую неделю.",
    "Сбрасывай напряжение через тело — оно не врёт.",
  ],
  taurus: [
    "Планируй отдых так же серьёзно, как дела.",
    "Не спеши с выводами в середине месяца — финал прояснит картину.",
  ],
  gemini: [
    "Оставь в расписании окна тишины — иначе идеи не созреют.",
    "Записывай мысли — лучшие приходят между делами.",
  ],
  cancer: [
    "Создай уют дома — это напрямую питает твою силу.",
    "Поддерживай связь с теми, кто согревает, а не опустошает.",
  ],
  leo: [
    "Сияй для радости процесса, а не только ради одобрения.",
    "Щедрость к себе так же важна, как к другим.",
  ],
  virgo: [
    "«Достаточно хорошо» — нормальный стандарт этого месяца.",
    "В конце месяца отложи списки — ты уже сделал многое.",
  ],
  libra: [
    "Выбирай сердцем, но проверяй разумом.",
    "Красота пространства — ресурс, а не роскошь.",
  ],
  scorpio: [
    "Отпусти то, что не питает — освободится место для нового.",
    "Глубокий разговор с собой в тишине даст ответы.",
  ],
  sagittarius: [
    "Скажи «да» одному приключению — вселенная поддержит.",
    "Гибкость к планам — возможность, а не угроза.",
  ],
  capricorn: [
    "Отдых — часть стратегии. Запланируй паузы без вины.",
    "Признай прогресс — ты уже прошёл длинный путь.",
  ],
  aquarius: [
    "Делай по-своему — оригинальность на твоей стороне.",
    "Не объясняй каждый выбор — иногда достаточно идти.",
  ],
  pisces: [
    "Записывай сны и догадки — они могут оказаться ключом.",
    "Мягкие границы защитят энергию — говори «нет» без вины.",
  ],
};

function hashSeed(value: string): number {
  let hash = 0;

  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }

  return hash;
}

function pickFrom<T>(items: T[], seed: number, offset = 0): T {
  return items[(seed + offset) % items.length]!;
}

function padDay(day: number): string {
  return String(day).padStart(2, "0");
}

function getMonthStart(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function getDaysInMonth(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
}

export function formatMonthLabel(date: Date): string {
  return `${MONTH_NAMES[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatMonthRange(date: Date): string {
  const start = getMonthStart(date);
  const endDay = getDaysInMonth(date);
  const end = new Date(date.getFullYear(), date.getMonth(), endDay);

  return `${formatForecastDate(start).slice(0, 5)} — ${formatForecastDate(end)}`;
}

function formatPhaseRange(
  year: number,
  month: number,
  startDay: number,
  endDay: number,
): string {
  const monthPart = padDay(month + 1);
  const lastDay = Math.min(endDay, getDaysInMonth(new Date(year, month, 1)));

  return `${padDay(startDay)}.${monthPart} — ${padDay(lastDay)}.${monthPart}`;
}

export function getMonthForecast(
  birthDate: Date,
  forecastDate = new Date(),
): MonthForecastResult {
  const sign = getZodiacSign(birthDate);
  const monthKey = `${forecastDate.getFullYear()}-${forecastDate.getMonth() + 1}`;
  const seed = hashSeed(`${monthKey}-${sign.id}`);
  const daysInMonth = getDaysInMonth(forecastDate);

  const phases = MONTH_PHASES.map((phase, index) => {
    const endDay = Math.min(phase.endDay, daysInMonth);

    return {
      label: phase.label,
      range: formatPhaseRange(
        forecastDate.getFullYear(),
        forecastDate.getMonth(),
        phase.startDay,
        endDay,
      ),
      focus: pickFrom(PHASE_FOCUS_POOL, seed, index + 2),
    };
  });

  return {
    sign,
    monthLabel: formatMonthLabel(forecastDate),
    monthRange: formatMonthRange(forecastDate),
    headline: pickFrom(MONTH_HEADLINES, seed),
    theme: pickFrom(MONTH_THEMES, seed, 1),
    phases,
    love: pickFrom(MONTH_LOVE[sign.id], seed, 3),
    work: pickFrom(MONTH_WORK[sign.id], seed, 4),
    energy: pickFrom(MONTH_ENERGY[sign.id], seed, 5),
    advice: pickFrom(MONTH_ADVICE[sign.id], seed, 6),
  };
}

export function buildMonthForecastVerdict(result: MonthForecastResult): string {
  const phaseLines = result.phases.map(
    (phase) => `${phase.label} (${phase.range}): ${phase.focus}`,
  );

  return [
    `${result.sign.symbol} ${result.sign.name} · ${result.monthLabel}`,
    `${result.monthRange} · стихия ${getElementLabel(result.sign.element)}`,
    "",
    `${result.headline}.`,
    `Главная тема месяца: ${result.theme}.`,
    "",
    ...phaseLines,
    "",
    `Любовь: ${result.love}`,
    "",
    `Работа: ${result.work}`,
    "",
    `Энергия: ${result.energy}`,
    "",
    `Совет звёзд: ${result.advice}`,
  ].join("\n");
}

export function getMonthForecastFromInput(
  birthDateInput: string,
  forecastDate = new Date(),
): MonthForecastResult | null {
  const birthDate = parseBirthDateInput(birthDateInput);

  if (!birthDate) {
    return null;
  }

  return getMonthForecast(birthDate, forecastDate);
}

export { isValidBirthDateInput, parseBirthDateInput };
