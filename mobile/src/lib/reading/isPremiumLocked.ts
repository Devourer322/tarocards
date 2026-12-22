import type { ReadingAccessUi } from '../../api/client';
import type { PublicUser } from '../../api/types';
import { hasPremiumPlan, PREMIUM_ONLY_READING_IDS } from './premium-only-ids';

/**
 * Премиум-плашка и блок входа: не зависим только от badge (API может быть пустым/старым).
 */
export function isPracticePremiumLocked(
  readingId: string,
  user: PublicUser | null | undefined,
  accessUi?: ReadingAccessUi,
): boolean {
  if (user && hasPremiumPlan(user.subscriptionPlan)) {
    return false;
  }

  if (accessUi?.requiresPremium === true) {
    return true;
  }

  if (accessUi && !accessUi.canStart && accessUi.badge?.toLowerCase().includes('премиум')) {
    return true;
  }

  return PREMIUM_ONLY_READING_IDS.has(readingId);
}

/** @deprecated используйте isPracticePremiumLocked */
export function isPremiumLocked(ui: ReadingAccessUi | undefined): boolean {
  if (!ui || ui.canStart) {
    return false;
  }
  if (ui.requiresPremium) {
    return true;
  }
  return ui.badge?.toLowerCase().includes('премиум') ?? false;
}