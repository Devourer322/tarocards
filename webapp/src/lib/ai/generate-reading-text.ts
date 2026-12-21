import { generateCompletion } from "@/lib/ai/completion";
import { resolveReadingPrompt } from "@/lib/ai/resolve-reading";
import type { Locale } from "@/i18n/locales";
import { defaultLocale } from "@/i18n/locales";

export type GeneratedReadingText = {
  text: string;
  source: "ai" | "static";
};

export async function generateReadingText(
  readingId: string,
  context: unknown,
  locale: Locale = defaultLocale,
): Promise<GeneratedReadingText | null> {
  const resolved = resolveReadingPrompt(readingId, context, locale);

  if (!resolved) {
    return null;
  }

  const generated = await generateCompletion({
    system: resolved.system,
    user: resolved.user,
    maxTokens: resolved.maxTokens,
    minLength: resolved.minLength,
  });

  if (generated) {
    return { text: generated, source: "ai" };
  }

  return { text: resolved.fallback, source: "static" };
}
