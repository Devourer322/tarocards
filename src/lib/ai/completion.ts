import { getOpenAIClient } from "@/lib/ai/openai-client";
import { normalizeAiText } from "@/lib/ai/normalize";

type GenerateCompletionOptions = {
  system: string;
  user: string;
  maxTokens: number;
  minLength?: number;
};

export async function generateCompletion({
  system,
  user,
  maxTokens,
  minLength = 20,
}: GenerateCompletionOptions): Promise<string | null> {
  const openai = getOpenAIClient();

  if (!openai) {
    return null;
  }

  try {
    const response = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
      temperature: 0.92,
      max_tokens: maxTokens,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    });

    const text = response.choices[0]?.message?.content?.trim();

    if (!text || text.length < minLength) {
      return null;
    }

    return normalizeAiText(text);
  } catch (error) {
    console.error("[generateCompletion]", error);
    return null;
  }
}
