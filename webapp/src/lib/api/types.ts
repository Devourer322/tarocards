/** Контракт совпадает с `PublicUser` в корневом `src/lib/db/users.ts`. */
export type PublicUser = {
  id: string;
  username: string;
  email: string | null;
  googleId: string | null;
  avatarUrl: string | null;
  telegramId: string | null;
  availablePractice: number;
  subscriptionPlan: "FREE" | "PLUS" | "PRO";
  birthDate: string | null;
  birthTimeApprox: string | null;
  onboardingCompletedAt: string | null;
  createdAt: string;
  isGuest: boolean;
};

export type MeResponse = {
  user: PublicUser;
};