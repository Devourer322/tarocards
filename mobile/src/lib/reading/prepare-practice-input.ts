import type { FieldSpec, PracticeDefinition } from '../../practices/practice-catalog';

const MIN_QUESTION_LENGTH = 5;
const MAX_QUESTION_LENGTH = 200;

export type PreparePracticeInputResult =
  | { ok: true; input: Record<string, string> }
  | { ok: false; message: string };

function validateQuestion(raw: string, label: string): string | null {
  if (raw.length < MIN_QUESTION_LENGTH) {
    return `${label}: минимум ${MIN_QUESTION_LENGTH} символов.`;
  }
  if (raw.length > MAX_QUESTION_LENGTH) {
    return `${label}: не больше ${MAX_QUESTION_LENGTH} символов.`;
  }
  return null;
}

function fieldRequiresQuestionRules(field: FieldSpec): boolean {
  return field.kind === 'text' && field.key === 'question';
}

export function preparePracticeInput(
  definition: PracticeDefinition,
  values: Record<string, string>,
): PreparePracticeInputResult {
  const input: Record<string, string> = {};

  for (const field of definition.fields) {
    if (field.kind === 'relationshipFocus') {
      const focus = values.focus?.trim() ?? '';
      if (!focus) {
        return { ok: false, message: 'Выберите фокус расклада.' };
      }
      input.focus = focus;
      continue;
    }

    if (field.kind === 'city') {
      const cityId = values.cityId?.trim() ?? '';
      if (!cityId) {
        return { ok: false, message: `Укажите ${field.label.toLowerCase()}.` };
      }
      input.cityId = cityId;
      continue;
    }

    const raw = values[field.key]?.trim() ?? '';
    if (!raw) {
      if (field.kind === 'text' && field.key === 'question') {
        return { ok: false, message: 'Введите вопрос, затем нажмите «Получить расклад».' };
      }
      return { ok: false, message: `Заполните поле «${field.label}».` };
    }

    if (fieldRequiresQuestionRules(field)) {
      const questionError = validateQuestion(raw, field.label);
      if (questionError) {
        return { ok: false, message: questionError };
      }
    }

    input[field.key] = raw;
  }

  return { ok: true, input };
}

export function canSubmitPractice(
  definition: PracticeDefinition,
  values: Record<string, string>,
): boolean {
  return preparePracticeInput(definition, values).ok;
}