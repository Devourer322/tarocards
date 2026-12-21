import { drawUniqueRunes, type Rune } from "@/lib/runes/runes";

export type QuestionRuneResult = {
  question: string;
  rune: Rune;
};

export function performQuestionRuneReading(question: string): QuestionRuneResult {
  const [rune] = drawUniqueRunes(1);

  return {
    question: question.trim(),
    rune: rune!,
  };
}

export function buildQuestionRuneVerdict(result: QuestionRuneResult): string {
  const { question, rune } = result;

  return [
    `На вопрос «${question}» откликается руна ${rune.name} (${rune.symbol}).`,
    `${rune.title}. Акцент: ${rune.accent}.`,
    "",
    rune.meaning,
    "",
    `Совет: ${rune.guidance}`,
    `Избегай: ${rune.avoid}.`,
  ].join("\n");
}
