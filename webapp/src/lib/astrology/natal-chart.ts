import {
  BIRTH_CITIES,
  DEFAULT_BIRTH_CITY_ID,
  type BirthCity,
} from "@/lib/astrology/birth-cities";
import {
  getElementLabel,
  getZodiacSign,
  ZODIAC_SIGNS,
  type ZodiacSign,
  type ZodiacSignId,
} from "@/lib/astrology/zodiac";
import {
  isValidBirthDateInput,
  parseBirthDateInput,
} from "@/lib/numerology/destiny-number";

export type NatalBody = "sun" | "moon" | "ascendant";

export type NatalAspectType =
  | "conjunction"
  | "sextile"
  | "square"
  | "trine"
  | "opposition";

export type { BirthCity };
export { BIRTH_CITIES, DEFAULT_BIRTH_CITY_ID };

export type NatalPlacement = {
  body: NatalBody;
  label: string;
  glyph: string;
  sign: ZodiacSign;
  title: string;
  meaning: string;
};

export type NatalAspect = {
  bodies: [NatalBody, NatalBody];
  pairLabel: string;
  type: NatalAspectType;
  aspectLabel: string;
  meaning: string;
};

export type NatalChartResult = {
  formattedBirthDate: string;
  formattedBirthTime: string;
  birthPlace: string;
  sun: NatalPlacement;
  moon: NatalPlacement;
  ascendant: NatalPlacement;
  aspects: NatalAspect[];
  synthesis: string;
};


const SIGN_IDS: ZodiacSignId[] = ZODIAC_SIGNS.map((sign) => sign.id);

const SIGN_BY_ID = Object.fromEntries(
  ZODIAC_SIGNS.map((sign) => [sign.id, sign]),
) as Record<ZodiacSignId, ZodiacSign>;

const BODY_LABELS: Record<NatalBody, { label: string; glyph: string }> = {
  sun: { label: "Солнце", glyph: "☉" },
  moon: { label: "Луна", glyph: "☽" },
  ascendant: { label: "Асцендент", glyph: "↑" },
};

const SUN_MEANINGS: Record<ZodiacSignId, { title: string; meaning: string }> = {
  aries: {
    title: "Солнце в Овне",
    meaning:
      "Ядро личности — смелость, импульс и стремление начинать первым. Ты живёшь через действие и прямоту.",
  },
  taurus: {
    title: "Солнце в Тельце",
    meaning:
      "Суть — устойчивость, чувственность и верность своим ценностям. Сила в терпении и умении создавать комфорт.",
  },
  gemini: {
    title: "Солнце в Близнецах",
    meaning:
      "Личность раскрывается через слово, любопытство и гибкость. Ты собираешь мир из идей и связей.",
  },
  cancer: {
    title: "Солнце в Раке",
    meaning:
      "Центр — эмоции, дом и забота. Ты чувствуешь глубоко и защищаешь то, что по-настоящему дорого.",
  },
  leo: {
    title: "Солнце во Льве",
    meaning:
      "Сердце карты — творчество, щедрость и потребность сиять. Ты ведёшь примером и вдохновляешь других.",
  },
  virgo: {
    title: "Солнце в Деве",
    meaning:
      "Суть — служение, порядок и внимание к деталям. Сила в умении улучшать и делать полезное.",
  },
  libra: {
    title: "Солнце в Весах",
    meaning:
      "Ядро — гармония, партнёрство и эстетика. Ты ищешь баланс и красоту в отношениях и решениях.",
  },
  scorpio: {
    title: "Солнце в Скорпионе",
    meaning:
      "Суть — глубина, трансформация и интенсивность. Ты не боишься правды и проходишь через кризисы сильнее.",
  },
  sagittarius: {
    title: "Солнце в Стрельце",
    meaning:
      "Центр — свобода, смысл и расширение горизонтов. Ты живёшь в поиске истины и приключений.",
  },
  capricorn: {
    title: "Солнце в Козероге",
    meaning:
      "Ядро — цель, дисциплина и ответственность. Ты строишь результат шаг за шагом и ценишь надёжность.",
  },
  aquarius: {
    title: "Солнце в Водолее",
    meaning:
      "Суть — оригинальность, идеи и свобода мысли. Ты смотришь вперёд и часто опережаешь своё время.",
  },
  pisces: {
    title: "Солнце в Рыбах",
    meaning:
      "Центр — интуиция, сострадание и творческое воображение. Ты чувствуешь тонкие слои реальности.",
  },
};

const MOON_MEANINGS: Record<ZodiacSignId, { title: string; meaning: string }> = {
  aries: {
    title: "Луна в Овне",
    meaning:
      "Эмоции быстрые и прямолинейные — ты реагируешь импульсом и нуждаешься в свободе чувствовать.",
  },
  taurus: {
    title: "Луна в Тельце",
    meaning:
      "Душевный покой приходит через стабильность и телесный комфорт. Тебе важны надёжность и простые радости.",
  },
  gemini: {
    title: "Луна в Близнецах",
    meaning:
      "Настроение меняется через общение и новые впечатления. Разговор и любопытство успокаивают изнутри.",
  },
  cancer: {
    title: "Луна в Раке",
    meaning:
      "Эмоции глубокие и защитные — дом, близость и память дают чувство безопасности.",
  },
  leo: {
    title: "Луна во Льве",
    meaning:
      "Сердце хочет признания и тепла. Тебе важно чувствовать, что тебя ценят и видят.",
  },
  virgo: {
    title: "Луна в Деве",
    meaning:
      "Спокойствие приходит через порядок и заботу о делах. Тревога уходит, когда есть ясный план.",
  },
  libra: {
    title: "Луна в Весах",
    meaning:
      "Эмоциональный баланс связан с отношениями. Гармония в паре и красота вокруг питают душу.",
  },
  scorpio: {
    title: "Луна в Скорпионе",
    meaning:
      "Чувства интенсивные и глубокие — ты переживаешь всё по-настоящему и нуждаешься в доверии.",
  },
  sagittarius: {
    title: "Луна в Стрельце",
    meaning:
      "Душа отдыхает в свободе, путешествиях и смысле. Оптимизм и перспектива возвращают силы.",
  },
  capricorn: {
    title: "Луна в Козероге",
    meaning:
      "Эмоции сдержанные, но прочные — опора в ответственности и достигнутом результате.",
  },
  aquarius: {
    title: "Луна в Водолее",
    meaning:
      "Внутренний мир живёт идеями и дружбой. Тебе нужно пространство быть собой, вне шаблонов.",
  },
  pisces: {
    title: "Луна в Рыбах",
    meaning:
      "Чувствительность высокая — ты впитываешь атмосферу и ищешь тихое уединение для восстановления.",
  },
};

const ASC_MEANINGS: Record<ZodiacSignId, { title: string; meaning: string }> = {
  aries: {
    title: "Асцендент в Овне",
    meaning:
      "Первое впечатление — энергичное и смелое. Мир видит в тебе инициатора и человека действия.",
  },
  taurus: {
    title: "Асцендент в Тельце",
    meaning:
      "Снаружи ты спокоен, основателен и надёжен. Окружающие чувствуют устойчивость и тепло.",
  },
  gemini: {
    title: "Асцендент в Близнецах",
    meaning:
      "Первое впечатление — лёгкое и общительное. Тебя воспринимают как живого собеседника.",
  },
  cancer: {
    title: "Асцендент в Раке",
    meaning:
      "Снаружи ты мягкий и внимательный. Окружающие чувствуют заботу и эмоциональную глубину.",
  },
  leo: {
    title: "Асцендент во Льве",
    meaning:
      "Первое впечатление — яркое и уверенное. Мир видит в тебе харизму и внутреннее достоинство.",
  },
  virgo: {
    title: "Асцендент в Деве",
    meaning:
      "Снаружи ты собранный и внимательный к деталям. Окружающие ценят твою аккуратность и ясность.",
  },
  libra: {
    title: "Асцендент в Весах",
    meaning:
      "Первое впечатление — приятное и дипломатичное. Тебя воспринимают как человека такта и стиля.",
  },
  scorpio: {
    title: "Асцендент в Скорпионе",
    meaning:
      "Снаружи ты загадочный и проницательный. Окружающие чувствуют глубину и силу.",
  },
  sagittarius: {
    title: "Асцендент в Стрельце",
    meaning:
      "Первое впечатление — открытое и жизнерадостное. Мир видит в тебе искателя и оптимиста.",
  },
  capricorn: {
    title: "Асцендент в Козероге",
    meaning:
      "Снаружи ты серьёзный и собранный. Окружающие воспринимают тебя как надёжного и целеустремлённого.",
  },
  aquarius: {
    title: "Асцендент в Водолее",
    meaning:
      "Первое впечатление — необычное и свободное. Тебя видят как оригинального и независимого.",
  },
  pisces: {
    title: "Асцендент в Рыбах",
    meaning:
      "Снаружи ты мягкий и мечтательный. Окружающие чувствуют тонкую интуицию и эмпатию.",
  },
};

const ASPECT_LABELS: Record<NatalAspectType, string> = {
  conjunction: "Соединение",
  sextile: "Секстиль",
  square: "Квадрат",
  trine: "Тригон",
  opposition: "Оппозиция",
};

function getJulianDay(date: Date): number {
  const year = date.getUTCFullYear();
  let month = date.getUTCMonth() + 1;
  let y = year;
  const day = date.getUTCDate();
  const hour = date.getUTCHours();
  const minute = date.getUTCMinutes();
  const second = date.getUTCSeconds();

  if (month <= 2) {
    y -= 1;
    month += 12;
  }

  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  const dayFraction =
    (hour + minute / 60 + second / 3600) / 24;

  return (
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (month + 1)) +
    day +
    B -
    1524.5 +
    dayFraction
  );
}

function buildBirthUtcDate(
  birthDate: Date,
  hours: number,
  minutes: number,
  cityLongitude: number,
): Date {
  const year = birthDate.getFullYear();
  const month = birthDate.getMonth();
  const day = birthDate.getDate();
  const utcHours = hours - cityLongitude / 15;
  let wholeHours = Math.floor(utcHours);
  let utcMinutes = minutes + Math.round((utcHours - wholeHours) * 60);
  let utcDay = day;

  if (utcMinutes >= 60) {
    utcMinutes -= 60;
    wholeHours += 1;
  }

  if (utcMinutes < 0) {
    utcMinutes += 60;
    wholeHours -= 1;
  }

  if (wholeHours >= 24) {
    wholeHours -= 24;
    utcDay += 1;
  }

  if (wholeHours < 0) {
    wholeHours += 24;
    utcDay -= 1;
  }

  return new Date(Date.UTC(year, month, utcDay, wholeHours, utcMinutes, 0));
}

function getMoonLongitude(jd: number): number {
  const days = jd - 2451545.0;
  const moonMean = 218.316 + 13.176396 * days;
  const sunMean = 280.466 + 0.9856474 * days;
  const moonAnomaly = 134.963 + 13.064993 * days;
  const correction =
    6.289 * Math.sin((moonAnomaly * Math.PI) / 180) +
    1.274 * Math.sin(((2 * moonMean - sunMean) * Math.PI) / 180);

  return ((moonMean + correction) % 360 + 360) % 360;
}

function getAscendantLongitude(
  jd: number,
  latitude: number,
  longitude: number,
): number {
  const T = (jd - 2451545.0) / 36525.0;
  let theta =
    280.46061837 +
    360.98564736629 * (jd - 2451545.0) +
    0.000387933 * T * T -
    0.000000058 * T * T * T +
    longitude;

  theta = ((theta % 360) + 360) % 360;

  const obliquity = 23.439291 - 0.0130042 * T;
  const eps = (obliquity * Math.PI) / 180;
  const lstRad = (theta * Math.PI) / 180;
  const latRad = (latitude * Math.PI) / 180;

  const y = Math.cos(lstRad);
  const x = -(Math.sin(lstRad) * Math.cos(eps) + Math.tan(latRad) * Math.sin(eps));
  const asc = (Math.atan2(y, x) * 180) / Math.PI;

  return ((asc % 360) + 360) % 360;
}

function getSignFromLongitude(longitude: number): ZodiacSign {
  const index = Math.floor(longitude / 30) % 12;

  return SIGN_BY_ID[SIGN_IDS[index]!]!;
}

function getSignIndex(signId: ZodiacSignId): number {
  return SIGN_IDS.indexOf(signId);
}

function getSignDistance(a: ZodiacSignId, b: ZodiacSignId): number {
  const diff = Math.abs(getSignIndex(a) - getSignIndex(b));

  return Math.min(diff, 12 - diff);
}

function getAspectType(distance: number): NatalAspectType | null {
  switch (distance) {
    case 0:
      return "conjunction";
    case 2:
      return "sextile";
    case 3:
      return "square";
    case 4:
      return "trine";
    case 6:
      return "opposition";
    default:
      return null;
  }
}

function getAspectMeaning(
  body1: NatalBody,
  body2: NatalBody,
  type: NatalAspectType,
): string {
  const label1 = BODY_LABELS[body1].label.toLowerCase();
  const label2 = BODY_LABELS[body2].label.toLowerCase();

  const key = `${body1}-${body2}-${type}`;

  const meanings: Record<string, string> = {
    "sun-moon-conjunction":
      "Сердце и эмоции в унисон — внутренняя целостность и ясность желаний.",
    "sun-moon-sextile":
      "Сознание и чувства поддерживают друг друга — легко быть собой в отношениях.",
    "sun-moon-square":
      "Между «хочу» и «чувствую» есть напряжение — оно учит честности с собой.",
    "sun-moon-trine":
      "Эмоции и цели текут в одном направлении — внутренний ресурс восстанавливается быстро.",
    "sun-moon-opposition":
      "Потребность в близости и потребность в свободе встречаются лицом к лицу — баланс здесь ключ.",
    "sun-ascendant-conjunction":
      "Ты выглядишь так, как есть на самом деле — аутентичность притягивает и убеждает.",
    "sun-ascendant-sextile":
      "Внешность и суть дополняют друг друга — легко производить нужное впечатление.",
    "sun-ascendant-square":
      "Между тем, кем ты себя ощущаешь, и тем, как тебя видят, есть разрыв — он стимулирует рост.",
    "sun-ascendant-trine":
      "Образ и внутренний стержень совпадают — уверенность приходит естественно.",
    "sun-ascendant-opposition":
      "Ты отражаешься в других — партнёры и зеркала помогают увидеть свою суть.",
    "moon-ascendant-conjunction":
      "Эмоции на поверхности — ты открыт и чувствуешься окружающим сразу.",
    "moon-ascendant-sextile":
      "Настроение и первое впечатление гармонируют — легко вызывать доверие.",
    "moon-ascendant-square":
      "Внутренние переживания не всегда совпадают с образом — важно давать себе право быть разным.",
    "moon-ascendant-trine":
      "Чувства и поведение согласованы — эмоциональная искренность укрепляет связи.",
    "moon-ascendant-opposition":
      "Эмоции ищут баланс через других — близость учит принимать свою уязвимость.",
  };

  return (
    meanings[key] ??
    `${BODY_LABELS[body1].label} и ${BODY_LABELS[body2].label} образуют ${ASPECT_LABELS[type].toLowerCase()} — ${label1} и ${label2} взаимодействуют заметно в твоей карте.`
  );
}

function buildPlacement(body: NatalBody, sign: ZodiacSign): NatalPlacement {
  const meta = BODY_LABELS[body];
  const profile =
    body === "sun"
      ? SUN_MEANINGS[sign.id]
      : body === "moon"
        ? MOON_MEANINGS[sign.id]
        : ASC_MEANINGS[sign.id];

  return {
    body,
    label: meta.label,
    glyph: meta.glyph,
    sign,
    title: profile.title,
    meaning: profile.meaning,
  };
}

function buildAspects(
  sun: NatalPlacement,
  moon: NatalPlacement,
  ascendant: NatalPlacement,
): NatalAspect[] {
  const pairs: [NatalPlacement, NatalPlacement][] = [
    [sun, moon],
    [sun, ascendant],
    [moon, ascendant],
  ];

  const aspects: NatalAspect[] = [];

  for (const [first, second] of pairs) {
    const distance = getSignDistance(first.sign.id, second.sign.id);
    const type = getAspectType(distance);

    if (!type) {
      continue;
    }

    aspects.push({
      bodies: [first.body, second.body],
      pairLabel: `${first.label} — ${second.label}`,
      type,
      aspectLabel: ASPECT_LABELS[type],
      meaning: getAspectMeaning(first.body, second.body, type),
    });
  }

  return aspects;
}

function buildSynthesis(
  sun: NatalPlacement,
  moon: NatalPlacement,
  ascendant: NatalPlacement,
): string {
  const elements = [sun.sign.element, moon.sign.element, ascendant.sign.element];
  const counts = elements.reduce<Record<string, number>>((acc, element) => {
    acc[element] = (acc[element] ?? 0) + 1;

    return acc;
  }, {});

  const dominant = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0];

  if (!dominant) {
    return "Три опоры карты — Солнце, Луна и Асцендент — создают уникальный рисунок личности.";
  }

  const elementText: Record<string, string> = {
    fire: "В карте много огня — энергия, инициатива и страсть ведут тебя вперёд.",
    earth: "Земная опора доминирует — практичность, терпение и результат — твои союзники.",
    air: "Воздух ведёт карту — идеи, общение и гибкость открывают пути.",
    water: "Вода на первом плане — интуиция, чувства и глубина формируют твой мир.",
  };

  return elementText[dominant] ?? "";
}

function formatBirthDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = String(date.getFullYear());

  return `${day}.${month}.${year}`;
}

export function isValidBirthTimeInput(value: string): boolean {
  return /^([01]\d|2[0-3]):([0-5]\d)$/.test(value.trim());
}

export function parseBirthTimeInput(value: string): { hours: number; minutes: number } | null {
  if (!isValidBirthTimeInput(value)) {
    return null;
  }

  const [hours, minutes] = value.trim().split(":").map(Number);

  return { hours: hours!, minutes: minutes! };
}

export function getBirthCity(cityId: string): BirthCity | null {
  return BIRTH_CITIES.find((city) => city.id === cityId) ?? null;
}

export function isValidNatalInput(
  birthDateInput: string,
  birthTimeInput: string,
  cityId: string,
): boolean {
  return (
    isValidBirthDateInput(birthDateInput) &&
    isValidBirthTimeInput(birthTimeInput) &&
    getBirthCity(cityId) !== null
  );
}

export function performNatalChartReading(
  birthDateInput: string,
  birthTimeInput: string,
  cityId: string,
): NatalChartResult | null {
  const birthDate = parseBirthDateInput(birthDateInput);
  const birthTime = parseBirthTimeInput(birthTimeInput);
  const city = getBirthCity(cityId);

  if (!birthDate || !birthTime || !city) {
    return null;
  }

  const birthUtc = buildBirthUtcDate(
    birthDate,
    birthTime.hours,
    birthTime.minutes,
    city.longitude,
  );
  const jd = getJulianDay(birthUtc);

  const sunSign = getZodiacSign(birthDate);
  const moonSign = getSignFromLongitude(getMoonLongitude(jd));
  const ascSign = getSignFromLongitude(
    getAscendantLongitude(jd, city.latitude, city.longitude),
  );

  const sun = buildPlacement("sun", sunSign);
  const moon = buildPlacement("moon", moonSign);
  const ascendant = buildPlacement("ascendant", ascSign);
  const aspects = buildAspects(sun, moon, ascendant);

  return {
    formattedBirthDate: formatBirthDate(birthDate),
    formattedBirthTime: birthTimeInput.trim(),
    birthPlace: city.name,
    sun,
    moon,
    ascendant,
    aspects,
    synthesis: buildSynthesis(sun, moon, ascendant),
  };
}

export function buildNatalChartVerdict(result: NatalChartResult): string {
  const lines = [
    `Карта рождения · ${result.formattedBirthDate} · ${result.formattedBirthTime}`,
    `Место: ${result.birthPlace}`,
    "",
    `${result.sun.glyph} ${result.sun.title}`,
    result.sun.meaning,
    "",
    `${result.moon.glyph} ${result.moon.title}`,
    result.moon.meaning,
    "",
    `${result.ascendant.glyph} ${result.ascendant.title}`,
    result.ascendant.meaning,
    "",
    result.synthesis,
  ];

  if (result.aspects.length > 0) {
    lines.push("", "Ключевые аспекты:");

    for (const aspect of result.aspects) {
      lines.push(
        "",
        `${aspect.pairLabel} · ${aspect.aspectLabel}`,
        aspect.meaning,
      );
    }
  }

  return lines.join("\n");
}

export function getNatalSignAngle(signId: ZodiacSignId): number {
  return getSignIndex(signId) * 30 - 90;
}

export { getElementLabel };
