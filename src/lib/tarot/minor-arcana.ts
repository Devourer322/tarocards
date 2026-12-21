import type { TarotCard, TarotSuit } from "@/lib/tarot/types";

type MinorCardDef = {
  file: string;
  id: string;
  rank: number;
  suit: TarotSuit;
  name: string;
  dailyMeaning: string;
};

const minorCards: MinorCardDef[] = [
  {
    file: "Cups01.jpg",
    id: "cups-ace",
    rank: 1,
    suit: "cups",
    name: "Туз Кубков",
    dailyMeaning:
      "Открывается новая эмоциональная глава — будь готов к искренности, нежности и вдохновению от сердца.",
  },
  {
    file: "Cups02.jpg",
    id: "cups-two",
    rank: 2,
    suit: "cups",
    name: "Двойка Кубков",
    dailyMeaning:
      "День связи и взаимности. Гармония в отношениях или встреча с человеком, который резонирует с твоей душой.",
  },
  {
    file: "Cups03.jpg",
    id: "cups-three",
    rank: 3,
    suit: "cups",
    name: "Тройка Кубков",
    dailyMeaning:
      "Радость в кругу близких. Празднуй маленькие победы — общение и поддержка друзей наполнят день светом.",
  },
  {
    file: "Cups04.jpg",
    id: "cups-four",
    rank: 4,
    suit: "cups",
    name: "Четвёрка Кубков",
    dailyMeaning:
      "Время переосмыслить чувства. Не застревай в апатии — новая возможность уже рядом, если поднять взгляд.",
  },
  {
    file: "Cups05.jpg",
    id: "cups-five",
    rank: 5,
    suit: "cups",
    name: "Пятёрка Кубков",
    dailyMeaning:
      "Грусть о потерянном затмевает радость. Позволь себе прожить эмоцию, но помни: не всё потеряно — опора остаётся.",
  },
  {
    file: "Cups06.jpg",
    id: "cups-six",
    rank: 6,
    suit: "cups",
    name: "Шестёрка Кубков",
    dailyMeaning:
      "Ностальгия и тёплые воспоминания. Связь с прошлым может исцелить — вернись к тому, что когда-то дарило покой.",
  },
  {
    file: "Cups07.jpg",
    id: "cups-seven",
    rank: 7,
    suit: "cups",
    name: "Семёрка Кубков",
    dailyMeaning:
      "Много желаний и иллюзий. Различай мечту и самообман — выбери одно направление и следуй ему с ясностью.",
  },
  {
    file: "Cups08.jpg",
    id: "cups-eight",
    rank: 8,
    suit: "cups",
    name: "Восьмёрка Кубков",
    dailyMeaning:
      "Пора уйти от того, что больше не наполняет. Отпусти привычное ради поиска более глубокого смысла.",
  },
  {
    file: "Cups09.jpg",
    id: "cups-nine",
    rank: 9,
    suit: "cups",
    name: "Девятка Кубков",
    dailyMeaning:
      "День удовлетворения и исполнения желаний. Позволь себе насладиться моментом — ты заслужил это чувство полноты.",
  },
  {
    file: "Cups10.jpg",
    id: "cups-ten",
    rank: 10,
    suit: "cups",
    name: "Десятка Кубков",
    dailyMeaning:
      "Гармония дома и сердечное счастье. Цените близких — сегодняшний день укрепляет эмоциональный фундамент.",
  },
  {
    file: "Cups11.jpg",
    id: "cups-page",
    rank: 11,
    suit: "cups",
    name: "Паж Кубков",
    dailyMeaning:
      "Творческое послание или нежная новость. Будь открыт чудесам — интуиция подскажет, куда направить чувства.",
  },
  {
    file: "Cups12.jpg",
    id: "cups-knight",
    rank: 12,
    suit: "cups",
    name: "Рыцарь Кубков",
    dailyMeaning:
      "Романтика и обаяние ведут тебя. Следуй за сердцем, но не теряй связь с реальностью — мечтательность может увлечь.",
  },
  {
    file: "Cups13.jpg",
    id: "cups-queen",
    rank: 13,
    suit: "cups",
    name: "Королева Кубков",
    dailyMeaning:
      "День сострадания и эмоциональной мудрости. Доверяй интуиции и создавай вокруг себя атмосферу принятия.",
  },
  {
    file: "Cups14.jpg",
    id: "cups-king",
    rank: 14,
    suit: "cups",
    name: "Король Кубков",
    dailyMeaning:
      "Эмоциональный баланс и зрелость. Управляй чувствами, а не подчиняйся им — дипломатия принесёт результат.",
  },
  {
    file: "Wands01.jpg",
    id: "wands-ace",
    rank: 1,
    suit: "wands",
    name: "Туз Жезлов",
    dailyMeaning:
      "Искра вдохновения и новый импульс. Смело начинай то, о чём давно мечтал — энергия дня поддерживает инициативу.",
  },
  {
    file: "Wands02.jpg",
    id: "wands-two",
    rank: 2,
    suit: "wands",
    name: "Двойка Жезлов",
    dailyMeaning:
      "Планируй будущее и расширяй горизонты. Стоишь на пороге решения — выбери направление и двигайся уверенно.",
  },
  {
    file: "Wands03.jpg",
    id: "wands-three",
    rank: 3,
    suit: "wands",
    name: "Тройка Жезлов",
    dailyMeaning:
      "Рост и дальновидность. Плоды прошлых усилий становятся видны — продолжай смотреть вперёд с оптимизмом.",
  },
  {
    file: "Wands04.jpg",
    id: "wands-four",
    rank: 4,
    suit: "wands",
    name: "Четвёрка Жезлов",
    dailyMeaning:
      "Праздник и стабильность. Хороший день для радостных событий, домашнего уюта и благодарности за достигнутое.",
  },
  {
    file: "Wands05.jpg",
    id: "wands-five",
    rank: 5,
    suit: "wands",
    name: "Пятёрка Жезлов",
    dailyMeaning:
      "Конкуренция и напряжение. Не бойся спора, но не превращай его в войну — здоровое соперничество закаляет.",
  },
  {
    file: "Wands06.jpg",
    id: "wands-six",
    rank: 6,
    suit: "wands",
    name: "Шестёрка Жезлов",
    dailyMeaning:
      "Победа и признание. Твои усилия замечены — прими похвалу с достоинством и двигайся к следующей цели.",
  },
  {
    file: "Wands07.jpg",
    id: "wands-seven",
    rank: 7,
    suit: "wands",
    name: "Семёрка Жезлов",
    dailyMeaning:
      "Защищай свою позицию. Вызовы есть, но у тебя достаточно сил отстоять то, во что веришь — не сдавайся.",
  },
  {
    file: "Wands08.jpg",
    id: "wands-eight",
    rank: 8,
    suit: "wands",
    name: "Восьмёрка Жезлов",
    dailyMeaning:
      "Быстрые события и стремительный прогресс. Дела ускоряются — будь готов реагировать и не упускай момент.",
  },
  {
    file: "Wands09.jpg",
    id: "wands-nine",
    rank: 9,
    suit: "wands",
    name: "Девятка Жезлов",
    dailyMeaning:
      "Стойкость перед финишем. Ты устал, но близок к цели — собери остатки сил и доведи начатое до конца.",
  },
  {
    file: "Wands10.jpg",
    id: "wands-ten",
    rank: 10,
    suit: "wands",
    name: "Десятка Жезлов",
    dailyMeaning:
      "Тяжёлая ноша ответственности. Пересмотри, что действительно твоё — делегируй лишнее и облегчи груз.",
  },
  {
    file: "Wands11.jpg",
    id: "wands-page",
    rank: 11,
    suit: "wands",
    name: "Паж Жезлов",
    dailyMeaning:
      "Энтузиазм и любопытство. Новая идея зажигает — исследуй смело, даже если опыт пока небольшой.",
  },
  {
    file: "Wands12.jpg",
    id: "wands-knight",
    rank: 12,
    suit: "wands",
    name: "Рыцарь Жезлов",
    dailyMeaning:
      "Страсть и приключения зовут. Действуй смело, но следи за импульсивностью — огонь нужно направлять, а не тушить.",
  },
  {
    file: "Wands13.jpg",
    id: "wands-queen",
    rank: 13,
    suit: "wands",
    name: "Королева Жезлов",
    dailyMeaning:
      "Уверенность и харизма. Сияй и вдохновляй других — твоя энергия заразительна, используй её с добротой.",
  },
  {
    file: "Wands14.jpg",
    id: "wands-king",
    rank: 14,
    suit: "wands",
    name: "Король Жезлов",
    dailyMeaning:
      "Лидерство и дальновидность. Бери инициативу в свои руки — сегодня ты способен вести за собой других.",
  },
  {
    file: "Swords01.jpg",
    id: "swords-ace",
    rank: 1,
    suit: "swords",
    name: "Туз Мечей",
    dailyMeaning:
      "Ясность ума и прорыв в понимании. Истина обнажается — прими её, даже если она неудобна.",
  },
  {
    file: "Swords02.jpg",
    id: "swords-two",
    rank: 2,
    suit: "swords",
    name: "Двойка Мечей",
    dailyMeaning:
      "Сложный выбор и внутренний тупик. Не откладывай решение бесконечно — сними повязку с глаз и посмотри правде в лицо.",
  },
  {
    file: "Swords03.jpg",
    id: "swords-three",
    rank: 3,
    suit: "swords",
    name: "Тройка Мечей",
    dailyMeaning:
      "Боль и разочарование. Сердце ранено — позволь себе прожить горе, исцеление начинается с честности.",
  },
  {
    file: "Swords04.jpg",
    id: "swords-four",
    rank: 4,
    suit: "swords",
    name: "Четвёрка Мечей",
    dailyMeaning:
      "Передышка и восстановление. Отложи борьбу — тишина и отдых вернут силы для нового этапа.",
  },
  {
    file: "Swords05.jpg",
    id: "swords-five",
    rank: 5,
    suit: "swords",
    name: "Пятёрка Мечей",
    dailyMeaning:
      "Конфликт с горьким послевкусием. Победа любой ценой пуста — подумай, стоит ли спор того, что ты теряешь.",
  },
  {
    file: "Swords06.jpg",
    id: "swords-six",
    rank: 6,
    suit: "swords",
    name: "Шестёрка Мечей",
    dailyMeaning:
      "Переход к более спокойным водам. Оставь трудности позади — путь к исцелению уже начался.",
  },
  {
    file: "Swords07.jpg",
    id: "swords-seven",
    rank: 7,
    suit: "swords",
    name: "Семёрка Мечей",
    dailyMeaning:
      "Хитрость и осторожность. Не всё прозрачно — действуй стратегически, но не предавай свои принципы.",
  },
  {
    file: "Swords08.jpg",
    id: "swords-eight",
    rank: 8,
    suit: "swords",
    name: "Восьмёрка Мечей",
    dailyMeaning:
      "Ощущение ловушки. Ограничения часто в голове — найди маленький шаг к свободе, он уже доступен.",
  },
  {
    file: "Swords09.jpg",
    id: "swords-nine",
    rank: 9,
    suit: "swords",
    name: "Девятка Мечей",
    dailyMeaning:
      "Тревога и бессонные мысли. Страхи преувеличены — поделись ими с кем-то или запиши, и груз станет легче.",
  },
  {
    file: "Swords10.jpg",
    id: "swords-ten",
    rank: 10,
    suit: "swords",
    name: "Десятка Мечей",
    dailyMeaning:
      "Конец болезненного цикла. Дно достигнуто — дальше только восход. Отпусти и начни заново.",
  },
  {
    file: "Swords11.jpg",
    id: "swords-page",
    rank: 11,
    suit: "swords",
    name: "Паж Мечей",
    dailyMeaning:
      "Любопытство и новые идеи. Следи за информацией — важное сообщение или инсайт может прийти неожиданно.",
  },
  {
    file: "Swords12.jpg",
    id: "swords-knight",
    rank: 12,
    suit: "swords",
    name: "Рыцарь Мечей",
    dailyMeaning:
      "Решительность и стремительность. Действуй быстро, но проверяй факты — поспешность может ранить.",
  },
  {
    file: "Swords13.jpg",
    id: "swords-queen",
    rank: 13,
    suit: "swords",
    name: "Королева Мечей",
    dailyMeaning:
      "Ясность и независимость. Говори прямо и честно — твоя проницательность поможет разрешить сложную ситуацию.",
  },
  {
    file: "Swords14.jpg",
    id: "swords-king",
    rank: 14,
    suit: "swords",
    name: "Король Мечей",
    dailyMeaning:
      "Интеллектуальная сила и авторитет. Руководствуйся логикой и справедливостью — разум твой главный союзник.",
  },
  {
    file: "Pentacles01.jpg",
    id: "pentacles-ace",
    rank: 1,
    suit: "pentacles",
    name: "Туз Пентаклей",
    dailyMeaning:
      "Новая материальная возможность. Семя изобилия посеяно — вложи в него внимание и труд.",
  },
  {
    file: "Pentacles02.jpg",
    id: "pentacles-two",
    rank: 2,
    suit: "pentacles",
    name: "Двойка Пентаклей",
    dailyMeaning:
      "Баланс и гибкость. Жонглируешь делами — расставь приоритеты и не теряй лёгкость в потоке задач.",
  },
  {
    file: "Pentacles03.jpg",
    id: "pentacles-three",
    rank: 3,
    suit: "pentacles",
    name: "Тройка Пентаклей",
    dailyMeaning:
      "Мастерство и командная работа. Сотрудничество принесёт результат — цени вклад каждого.",
  },
  {
    file: "Pentacles04.jpg",
    id: "pentacles-four",
    rank: 4,
    suit: "pentacles",
    name: "Четвёрка Пентаклей",
    dailyMeaning:
      "Сохранение и контроль. Береги ресурсы, но не сжимай кулаки слишком крепко — страх потери мешает росту.",
  },
  {
    file: "Pentacles05.jpg",
    id: "pentacles-five",
    rank: 5,
    suit: "pentacles",
    name: "Пятёрка Пентаклей",
    dailyMeaning:
      "Трудности и чувство нехватки. Тяжёлый период, но помощь рядом — не стесняйся просить поддержки.",
  },
  {
    file: "Pentacles06.jpg",
    id: "pentacles-six",
    rank: 6,
    suit: "pentacles",
    name: "Шестёрка Пентаклей",
    dailyMeaning:
      "Щедрость и обмен. Давай и принимай в равной мере — баланс дарения приносит гармонию.",
  },
  {
    file: "Pentacles07.jpg",
    id: "pentacles-seven",
    rank: 7,
    suit: "pentacles",
    name: "Семёрка Пентаклей",
    dailyMeaning:
      "Терпение и оценка результатов. Урожай созревает — продолжай вкладываться, прогресс уже виден.",
  },
  {
    file: "Pentacles08.jpg",
    id: "pentacles-eight",
    rank: 8,
    suit: "pentacles",
    name: "Восьмёрка Пентаклей",
    dailyMeaning:
      "Усердие и оттачивание навыка. День для сосредоточенной работы — каждая деталь имеет значение.",
  },
  {
    file: "Pentacles09.jpg",
    id: "pentacles-nine",
    rank: 9,
    suit: "pentacles",
    name: "Девятка Пентаклей",
    dailyMeaning:
      "Самодостаточность и комфорт. Наслаждайся плодами труда — ты заслужил это чувство стабильности.",
  },
  {
    file: "Pentacles10.jpg",
    id: "pentacles-ten",
    rank: 10,
    suit: "pentacles",
    name: "Десятка Пентаклей",
    dailyMeaning:
      "Долгосрочное благополучие и наследие. День семьи, традиций и прочного фундамента для будущего.",
  },
  {
    file: "Pentacles11.jpg",
    id: "pentacles-page",
    rank: 11,
    suit: "pentacles",
    name: "Паж Пентаклей",
    dailyMeaning:
      "Новые амбиции и обучение. Практичная возможность на горизонте — будь внимателен к деталям.",
  },
  {
    file: "Pentacles12.jpg",
    id: "pentacles-knight",
    rank: 12,
    suit: "pentacles",
    name: "Рыцарь Пентаклей",
    dailyMeaning:
      "Надёжность и методичность. Медленно, но верно — дисциплина сегодня важнее скорости.",
  },
  {
    file: "Pentacles13.jpg",
    id: "pentacles-queen",
    rank: 13,
    suit: "pentacles",
    name: "Королева Пентаклей",
    dailyMeaning:
      "Забота и практичная мудрость. Создавай уют и стабильность — твоё присутствие успокаивает других.",
  },
  {
    file: "Pentacles14.jpg",
    id: "pentacles-king",
    rank: 14,
    suit: "pentacles",
    name: "Король Пентаклей",
    dailyMeaning:
      "Материальный успех и надёжность. Управляй ресурсами мудро — финансовая стабильность в твоих руках.",
  },
];

export const minorArcana: TarotCard[] = minorCards.map((card) => ({
  id: card.id,
  image: `/tarot/${card.file}`,
  number: card.rank,
  name: card.name,
  arcana: "minor" as const,
  suit: card.suit,
  dailyMeaning: card.dailyMeaning,
}));
