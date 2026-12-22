/** Синхрон с webapp READING_FREE_ACCESS_RULES (premium_only). */
export const PREMIUM_ONLY_READING_IDS = new Set<string>([
  'tarot-daily',
  'tarot-relationship',
  'tarot-celtic',
  'num-destiny',
  'num-soul',
  'num-personality',
  'num-compatibility',
  'astro-month',
  'astro-compatibility',
  'astro-natal',
  'rune-three',
  'rune-question',
]);

export function hasPremiumPlan(plan: string): boolean {
  return plan === 'PLUS' || plan === 'PRO';
}