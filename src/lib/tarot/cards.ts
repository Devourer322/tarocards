import { minorArcana } from "@/lib/tarot/minor-arcana";
import type { TarotCard } from "@/lib/tarot/types";

export type { TarotCard, TarotSuit } from "@/lib/tarot/types";
export { TAROT_CARD_BACK } from "@/lib/tarot/types";

export const majorArcana: TarotCard[] = [
  {
    id: "fool",
    image: "/tarot/00-TheFool.jpg",
    number: 0,
    name: "Дурак",
    arcana: "major",
    dailyMeaning:
      "Сегодня день новых начинаний. Доверься интуиции и не бойся сделать первый шаг — вселенная поддерживает твоё смелое «да».",
  },
  {
    id: "magician",
    image: "/tarot/01-TheMagician.jpg",
    number: 1,
    name: "Маг",
    arcana: "major",
    dailyMeaning:
      "У тебя есть все ресурсы, чтобы воплотить задуманное. Сфокусируй волю и действуй — энергия дня усиливает твои намерения.",
  },
  {
    id: "high-priestess",
    image: "/tarot/02-TheHighPriestess.jpg",
    number: 2,
    name: "Верховная Жрица",
    arcana: "major",
    dailyMeaning:
      "Прислушайся к тишине внутри. Ответы приходят не через спешку, а через наблюдение и доверие к своему внутреннему голосу.",
  },
  {
    id: "empress",
    image: "/tarot/03-TheEmpress.jpg",
    number: 3,
    name: "Императрица",
    arcana: "major",
    dailyMeaning:
      "День изобилия и заботы о себе. Позволь себе удовольствие, творчество и тепло — то, что ты культивируешь, начнёт расти.",
  },
  {
    id: "emperor",
    image: "/tarot/04-TheEmperor.jpg",
    number: 4,
    name: "Император",
    arcana: "major",
    dailyMeaning:
      "Структура и ясные границы — твои союзники. Расставь приоритеты и возьми ответственность за то, что действительно важно.",
  },
  {
    id: "hierophant",
    image: "/tarot/05-TheHierophant.jpg",
    number: 5,
    name: "Иерофант",
    arcana: "major",
    dailyMeaning:
      "Ищи мудрость в проверенных источниках — наставник, традиция или опыт старших. Следование ценностям принесёт опору.",
  },
  {
    id: "lovers",
    image: "/tarot/06-TheLovers.jpg",
    number: 6,
    name: "Влюблённые",
    arcana: "major",
    dailyMeaning:
      "День выбора сердцем. Будь честен с собой в отношениях и решениях — гармония приходит, когда действуешь из любви, а не из страха.",
  },
  {
    id: "chariot",
    image: "/tarot/07-TheChariot.jpg",
    number: 7,
    name: "Колесница",
    arcana: "major",
    dailyMeaning:
      "Вперёд, несмотря на сомнения. Дисциплина и решимость помогут преодолеть препятствия — главное, держи курс и не оглядывайся.",
  },
  {
    id: "strength",
    image: "/tarot/08-Strength.jpg",
    number: 8,
    name: "Сила",
    arcana: "major",
    dailyMeaning:
      "Мягкая сила сильнее давления. Укрощай импульсы терпением и добротой — сегодня побеждает тот, кто сохраняет спокойствие.",
  },
  {
    id: "hermit",
    image: "/tarot/09-TheHermit.jpg",
    number: 9,
    name: "Отшельник",
    arcana: "major",
    dailyMeaning:
      "Уединение принесёт ясность. Отложи шум и посвяти время размышлению — в тишине откроется то, что было скрыто.",
  },
  {
    id: "wheel-of-fortune",
    image: "/tarot/10-WheelOfFortune.jpg",
    number: 10,
    name: "Колесо Фортуны",
    arcana: "major",
    dailyMeaning:
      "Жизнь входит в новый виток. Прими перемены как знак судьбы — удача на стороне тех, кто готов ловить момент.",
  },
  {
    id: "justice",
    image: "/tarot/11-Justice.jpg",
    number: 11,
    name: "Справедливость",
    arcana: "major",
    dailyMeaning:
      "День баланса и честности. Каждое действие имеет последствия — выбирай справедливо, и карма ответит взаимностью.",
  },
  {
    id: "hanged-man",
    image: "/tarot/12-TheHangedMan.jpg",
    number: 12,
    name: "Повешенный",
    arcana: "major",
    dailyMeaning:
      "Посмотри на ситуацию под другим углом. Пауза и принятие — не слабость, а путь к неожиданному озарению.",
  },
  {
    id: "death",
    image: "/tarot/13-Death.jpg",
    number: 13,
    name: "Смерть",
    arcana: "major",
    dailyMeaning:
      "Завершается один этап — освобождается место для нового. Отпусти то, что отжило, без страха: трансформация ведёт к росту.",
  },
  {
    id: "temperance",
    image: "/tarot/14-Temperance.jpg",
    number: 14,
    name: "Умеренность",
    arcana: "major",
    dailyMeaning:
      "Ищи золотую середину. Смешивай противоположности с мудростью — терпение и умеренность создадут гармонию в делах и чувствах.",
  },
  {
    id: "devil",
    image: "/tarot/15-TheDevil.jpg",
    number: 15,
    name: "Дьявол",
    arcana: "major",
    dailyMeaning:
      "Замечай, что тебя сдерживает — привычки, страхи, зависимости. Осознание цепей — первый шаг к свободе.",
  },
  {
    id: "tower",
    image: "/tarot/16-TheTower.jpg",
    number: 16,
    name: "Башня",
    arcana: "major",
    dailyMeaning:
      "Возможен резкий перелом иллюзий. То, что рушится, мешало росту — после потрясения откроется более прочный фундамент.",
  },
  {
    id: "star",
    image: "/tarot/17-TheStar.jpg",
    number: 17,
    name: "Звезда",
    arcana: "major",
    dailyMeaning:
      "После трудностей приходит надежда. Верь в светлое будущее и исцеляй раны — вселенная посылает знаки поддержки.",
  },
  {
    id: "moon",
    image: "/tarot/18-TheMoon.jpg",
    number: 18,
    name: "Луна",
    arcana: "major",
    dailyMeaning:
      "Не всё очевидно — доверяй снам и интуиции. Различай страх и предчувствие: истина проявится постепенно.",
  },
  {
    id: "sun",
    image: "/tarot/19-TheSun.jpg",
    number: 19,
    name: "Солнце",
    arcana: "major",
    dailyMeaning:
      "День радости, успеха и ясности. Свети открыто — твоя энергия заразительна, и хорошие новости уже на подходе.",
  },
  {
    id: "judgement",
    image: "/tarot/20-Judgement.jpg",
    number: 20,
    name: "Суд",
    arcana: "major",
    dailyMeaning:
      "Время подвести итоги и ответить на зов души. Прости себе прошлое и поднимись на новый уровень осознанности.",
  },
  {
    id: "world",
    image: "/tarot/21-TheWorld.jpg",
    number: 21,
    name: "Мир",
    arcana: "major",
    dailyMeaning:
      "Завершение цикла и чувство целостности. Празднуй достигнутое — ты на пороге новой, более зрелой главы.",
  },
];

export const tarotDeck: TarotCard[] = [...majorArcana, ...minorArcana];

export const TAROT_CARD_COUNT = tarotDeck.length;

export const TAROT_MAJOR_COUNT = majorArcana.length;

export const TAROT_MINOR_COUNT = minorArcana.length;

export function drawDailyCard(): TarotCard {
  const index = Math.floor(Math.random() * tarotDeck.length);
  return tarotDeck[index]!;
}

export type ThreeCardSpread = {
  past: TarotCard;
  present: TarotCard;
  future: TarotCard;
};

export function drawUniqueCards(count: number): TarotCard[] {
  const deck = [...tarotDeck];

  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j]!, deck[i]!];
  }

  return deck.slice(0, count);
}

export function drawThreeCards(): ThreeCardSpread {
  const [past, present, future] = drawUniqueCards(3);

  return { past: past!, present: present!, future: future! };
}

export function buildThreeCardVerdict(spread: ThreeCardSpread): string {
  return [
    `Прошлое — ${spread.past.name}. ${spread.past.dailyMeaning}`,
    `Настоящее — ${spread.present.name}. ${spread.present.dailyMeaning}`,
    `Будущее — ${spread.future.name}. ${spread.future.dailyMeaning}`,
  ].join("\n\n");
}

export function getTarotArcanaLabel(card: TarotCard): string {
  if (card.arcana === "major") {
    return "Старший аркан";
  }

  const suitLabels = {
    cups: "Кубки",
    wands: "Жезлы",
    swords: "Мечи",
    pentacles: "Пентакли",
  } as const;

  return suitLabels[card.suit!];
}

export function getTarotCardById(cardId: string): TarotCard | null {
  return tarotDeck.find((card) => card.id === cardId) ?? null;
}
