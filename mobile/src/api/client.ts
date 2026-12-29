import { API_BASE_URL } from '../config/env';
import type {
  HealthResponse,
  MobileAuthResponse,
  PracticeListItem,
  PublicUser,
  UpdateProfileInput,
} from './types';
import { clearSession, loadSession, saveSession } from '../auth/tokenStorage';
import { fetchWithTimeout } from './fetchWithTimeout';

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function refreshAccessToken(refreshToken: string): Promise<MobileAuthResponse> {
  const response = await fetchWithTimeout(`${API_BASE_URL}/api/mobile/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });

  if (!response.ok) {
    throw new ApiError(response.status, 'refresh failed');
  }

  return (await response.json()) as MobileAuthResponse;
}

async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
  retry = true,
): Promise<T> {
  const session = await loadSession();
  const headers = new Headers(options.headers ?? {});

  if (!headers.has('Content-Type') && options.body) {
    headers.set('Content-Type', 'application/json');
  }

  if (session?.accessToken) {
    headers.set('Authorization', `Bearer ${session.accessToken}`);
  }

  const response = await fetchWithTimeout(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (response.status === 401 && retry && session?.refreshToken) {
    try {
      const refreshed = await refreshAccessToken(session.refreshToken);
      await saveSession({
        accessToken: refreshed.accessToken,
        refreshToken: refreshed.refreshToken,
      });
      return apiFetch<T>(path, options, false);
    } catch {
      await clearSession();
      throw new ApiError(401, 'Unauthorized');
    }
  }

  if (!response.ok) {
    let message = response.statusText;
    try {
      const errBody = (await response.json()) as { error?: string };
      if (errBody.error) {
        message = errBody.error;
      }
    } catch {
      // ignore
    }
    throw new ApiError(response.status, message);
  }

  return (await response.json()) as T;
}

export async function getHealth(): Promise<HealthResponse> {
  const response = await fetchWithTimeout(`${API_BASE_URL}/api/health`);

  if (!response.ok) {
    throw new ApiError(response.status, 'health failed');
  }

  return (await response.json()) as HealthResponse;
}

export async function loginAsGuest(): Promise<MobileAuthResponse> {
  const response = await fetchWithTimeout(`${API_BASE_URL}/api/mobile/auth/guest`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!response.ok) {
    throw new ApiError(response.status, 'Guest session failed');
  }

  const data = (await response.json()) as MobileAuthResponse;
  await saveSession({
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
  });

  return data;
}

export async function loginWithAppleIdentityToken(
  identityToken: string,
  fullName?: { givenName?: string | null; familyName?: string | null },
): Promise<MobileAuthResponse> {
  const session = await loadSession();
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };

  if (session?.accessToken) {
    headers.Authorization = `Bearer ${session.accessToken}`;
  }

  const response = await fetchWithTimeout(`${API_BASE_URL}/api/mobile/auth/apple`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ identityToken, fullName }),
  });

  if (!response.ok) {
    throw new ApiError(response.status, 'Apple login failed');
  }

  const data = (await response.json()) as MobileAuthResponse;
  await saveSession({
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
  });

  return data;
}

export async function loginWithGoogleIdToken(idToken: string): Promise<MobileAuthResponse> {
  const session = await loadSession();
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };

  if (session?.accessToken) {
    headers.Authorization = `Bearer ${session.accessToken}`;
  }

  const response = await fetchWithTimeout(`${API_BASE_URL}/api/mobile/auth/google`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ idToken }),
  });

  if (!response.ok) {
    throw new ApiError(response.status, 'Google login failed');
  }

  const data = (await response.json()) as MobileAuthResponse;
  await saveSession({
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
  });

  return data;
}

export async function logoutMobile(): Promise<void> {
  const session = await loadSession();

  if (session?.refreshToken) {
    try {
      await fetch(`${API_BASE_URL}/api/mobile/auth/logout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken: session.refreshToken }),
      });
    } catch {
      // ignore network errors on logout
    }
  }

  await clearSession();
}

export async function getMe(): Promise<PublicUser> {
  const data = await apiFetch<{ user: PublicUser }>('/api/users/me');
  return data.user;
}

export type MobileStoreProductDefinition = {
  productId: string;
  plan: 'PLUS';
  months: 1 | 3 | 6 | 12;
  titleRu: string;
  subtitleRu: string;
};

export type MobileBillingCatalogResponse = {
  products: MobileStoreProductDefinition[];
  currentPlan: PublicUser['subscriptionPlan'];
  devVerifyAvailable: boolean;
};

export async function fetchBillingCatalog(): Promise<MobileBillingCatalogResponse> {
  return apiFetch<MobileBillingCatalogResponse>('/api/mobile/billing/catalog');
}

export type VerifyMobilePurchaseInput = {
  platform: 'google' | 'apple';
  productId: string;
  transactionId: string;
  purchaseToken?: string;
};

export async function verifyMobilePurchase(
  input: VerifyMobilePurchaseInput,
): Promise<{ user: PublicUser; plan: 'PLUS' | 'PRO'; verification: string }> {
  const data = await apiFetch<{
    user: PublicUser;
    plan: 'PLUS' | 'PRO';
    verification: string;
  }>('/api/mobile/billing/verify', {
    method: 'POST',
    body: JSON.stringify(input),
  });
  return data;
}

export async function updateProfile(input: UpdateProfileInput): Promise<PublicUser> {
  const data = await apiFetch<{ user: PublicUser }>('/api/users/me', {
    method: 'PATCH',
    body: JSON.stringify(input),
  });
  return data.user;
}

export async function listPractices(): Promise<PracticeListItem[]> {
  const data = await apiFetch<{ practices: PracticeListItem[] }>('/api/practices');
  return data.practices;
}

export type ReadingContextResponse = {
  context: Record<string, unknown>;
  headline?: string;
  resultExtras?: Record<string, unknown>;
};

export async function buildReadingContext(
  readingId: string,
  input: Record<string, unknown>,
): Promise<ReadingContextResponse> {
  return apiFetch<ReadingContextResponse>('/api/readings/context', {
    method: 'POST',
    body: JSON.stringify({ readingId, input }),
  });
}

export type BirthCityOption = { id: string; name: string };

export async function fetchBirthCities(): Promise<{
  cities: BirthCityOption[];
  defaultCityId: string;
}> {
  const response = await fetch(`${API_BASE_URL}/api/astrology/birth-cities`);
  if (!response.ok) {
    throw new ApiError(response.status, 'cities failed');
  }
  return (await response.json()) as { cities: BirthCityOption[]; defaultCityId: string };
}

export type GeneratedReadingText = {
  text: string;
  source: 'ai' | 'static';
};

export async function generateReading(
  readingId: string,
  context: Record<string, unknown> = {},
  locale: 'ru' | 'en' = 'ru',
): Promise<GeneratedReadingText> {
  const data = await apiFetch<GeneratedReadingText>('/api/readings/generate', {
    method: 'POST',
    body: JSON.stringify({ readingId, context, locale }),
  });
  return data;
}

export async function savePractice(
  practiceId: string,
  result: Record<string, unknown>,
): Promise<void> {
  await apiFetch('/api/practices', {
    method: 'POST',
    body: JSON.stringify({ practiceId, result }),
  });
}

export type ReadingAccessUi = {
  badge: string | null;
  canStart: boolean;
  blockMessage: string | null;
  requiresPremium?: boolean;
};

export type ReadingAccessMap = Record<string, ReadingAccessUi>;

export async function fetchReadingAccess(): Promise<ReadingAccessMap> {
  const data = await apiFetch<{ access: ReadingAccessMap }>('/api/readings/access');
  return data.access;
}