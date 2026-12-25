export type PublicUser = {
  id: string;
  username: string;
  email: string | null;
  googleId: string | null;
  avatarUrl: string | null;
  telegramId: string | null;
  availablePractice: number;
  subscriptionPlan: 'FREE' | 'PLUS' | 'PRO';
  birthDate: string | null;
  birthTimeApprox: string | null;
  onboardingCompletedAt: string | null;
  createdAt: string;
  isGuest: boolean;
};

export type UpdateProfileInput = {
  username?: string;
  birthDate?: string;
  birthTimeApprox?: string;
  completeOnboarding?: boolean;
};

export type MobileAuthResponse = {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  user: PublicUser;
};

export type HealthResponse = {
  status: string;
  name: string;
  database: string;
  message?: string;
};

export type PracticeListItem = {
  id: string;
  practiceId: string;
  type: string;
  createdAt: string;
  result: Record<string, unknown>;
};