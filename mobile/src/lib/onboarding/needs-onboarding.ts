import type { PublicUser } from '../../api/types';

export function needsOnboarding(user: PublicUser): boolean {
  return !user.onboardingCompletedAt;
}

/** Восстановление шага после remount (например, если сработал boot-loader). */
export function resolveOnboardingStep(
  user: PublicUser,
): 'birth' | 'name' | 'profile' {
  if (!user.birthDate || !user.birthTimeApprox) {
    return 'birth';
  }

  if (isGuestPlaceholderName(user.username)) {
    return 'name';
  }

  return 'profile';
}

export function isoBirthDateToInput(iso: string | null): string {
  if (!iso) {
    return '';
  }

  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return '';
  }

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

export function isGuestPlaceholderName(username: string): boolean {
  return username.trim().toLowerCase().startsWith('гость');
}