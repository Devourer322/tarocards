import {
  formatDisplayName,
  getLetterValue,
  getNameLetters,
  isValidSoulNameInput,
  isVowel,
  normalizeNameInput,
  reduceNameNumber,
} from "@/lib/numerology/name-numerology";

export type SoulNumberResult = {
  displayName: string;
  vowels: string[];
  vowelValues: number[];
  rawSum: number;
  number: number;
  title: string;
  meaning: string;
  accent: string;
};

const SOUL_NUMBER_MEANINGS: Record<
  number,
  Pick<SoulNumberResult, "title" | "meaning" | "accent">
> = {
  1: {
    title: "Жажда независимости",
    accent: "воля · самость",
    meaning:
      "В глубине души тебя движет потребность быть собой и идти своим путём. Ты стремишься к свободе решений и внутреннему ощущению, что жизнь — твоё творение.",
  },
  2: {
    title: "Жажда близости",
    accent: "союз · нежность",
    meaning:
      "Душа ищет гармонию и доверие. Тебе важно чувствовать связь с другими, быть услышанным и создавать пространство, где можно быть уязвимым без страха.",
  },
  3: {
    title: "Жажда выражения",
    accent: "радость · творчество",
    meaning:
      "Внутри живёт потребность делиться собой — словом, образом, чувством. Когда ты творишь и сияешь, душа чувствует, что пришла домой.",
  },
  4: {
    title: "Жажда опоры",
    accent: "покой · порядок",
    meaning:
      "Душа хочет стабильности и ясных правил. Тебе нужен надёжный фундамент — чтобы расслабиться, довериться жизни и строить что-то прочное.",
  },
  5: {
    title: "Жажда свободы",
    accent: "движение · опыт",
    meaning:
      "Внутри зовёт перемена и широта. Душа жаждет новых впечатлений, путешествий и ощущения, что жизнь не закрыта в четыре стены.",
  },
  6: {
    title: "Жажда любви",
    accent: "забота · дом",
    meaning:
      "Сердце стремится к теплу, семье и красоте вокруг. Тебе важно давать и принимать любовь — через заботу, верность и искреннее присутствие.",
  },
  7: {
    title: "Жажда тишины",
    accent: "глубина · поиск",
    meaning:
      "Душа тянется к уединению и смыслу. Тебе нужны пауза, размышление и связь с тем, что больше повседневной суеты.",
  },
  8: {
    title: "Жажда силы",
    accent: "результат · влияние",
    meaning:
      "Внутри живёт стремление к реализации и признанию. Душа хочет чувствовать, что ты способен влиять на свою судьбу и создавать значимое.",
  },
  9: {
    title: "Жажда света",
    accent: "отдача · сострадание",
    meaning:
      "Душа зовёт служить большему — помогать, исцелять, завершать циклы с мудростью. Тебе важно оставлять след добра и видеть красоту в людях.",
  },
  11: {
    title: "Жажда вдохновения",
    accent: "интуиция · идеал",
    meaning:
      "Мастер-число 11 усиливает духовную чувствительность. Душа жаждет высокого смысла, тонких знаков и возможности нести свет другим.",
  },
  22: {
    title: "Жажда великого",
    accent: "масштаб · мечта",
    meaning:
      "Мастер-число 22 говорит о глубинном стремлении воплощать большие замыслы. Внутри живёт архитектор — тот, кто хочет строить не на один день.",
  },
  33: {
    title: "Жажда исцеления",
    accent: "любовь · наставничество",
    meaning:
      "Мастер-число 33 связано с безусловной заботой. Душа стремится поддерживать, учить и исцелять — через тепло, принятие и мудрое сердце.",
  },
};

export function isValidNameInput(value: string): boolean {
  return isValidSoulNameInput(value);
}

export function getSoulNumber(name: string): SoulNumberResult {
  const displayName = formatDisplayName(name);
  normalizeNameInput(name);
  const vowels: string[] = [];
  const vowelValues: number[] = [];

  for (const char of getNameLetters(name)) {
    if (!isVowel(char)) {
      continue;
    }

    const value = getLetterValue(char);

    if (!value) {
      continue;
    }

    vowels.push(char);
    vowelValues.push(value);
  }

  const rawSum = vowelValues.reduce((total, value) => total + value, 0);
  const number = reduceNameNumber(rawSum);
  const profile = SOUL_NUMBER_MEANINGS[number]!;

  return {
    displayName,
    vowels,
    vowelValues,
    rawSum,
    number,
    ...profile,
  };
}

export function buildSoulNumberVerdict(result: SoulNumberResult): string {
  return [
    `Число души — ${result.number}. ${result.title}.`,
    `Акцент: ${result.accent}.`,
    "",
    result.meaning,
  ].join("\n");
}

export { formatDisplayName, normalizeNameInput };
