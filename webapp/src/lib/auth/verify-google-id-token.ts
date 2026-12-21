export type GoogleIdTokenProfile = {
  googleId: string;
  email: string | null;
  name: string;
  avatarUrl: string | null;
};

type GoogleTokenInfoResponse = {
  aud?: string;
  iss?: string;
  sub?: string;
  email?: string;
  name?: string;
  picture?: string;
  error?: string;
};

function getAllowedGoogleAudiences(): string[] {
  const values = [process.env.AUTH_GOOGLE_ID, process.env.AUTH_GOOGLE_ANDROID_CLIENT_ID];

  return values.filter((value): value is string => typeof value === "string" && value.trim().length > 0);
}

export async function verifyGoogleIdToken(idToken: string): Promise<GoogleIdTokenProfile | null> {
  const trimmed = idToken.trim();

  if (trimmed.length === 0) {
    return null;
  }

  const allowedAudiences = getAllowedGoogleAudiences();

  if (allowedAudiences.length === 0) {
    return null;
  }

  const response = await fetch(
    `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(trimmed)}`,
  );

  if (!response.ok) {
    return null;
  }

  const data = (await response.json()) as GoogleTokenInfoResponse;

  if (data.error || typeof data.sub !== "string") {
    return null;
  }

  if (typeof data.aud !== "string" || !allowedAudiences.includes(data.aud)) {
    return null;
  }

  const iss = data.iss;

  if (iss !== "https://accounts.google.com" && iss !== "accounts.google.com") {
    return null;
  }

  return {
    googleId: data.sub,
    email: typeof data.email === "string" ? data.email : null,
    name: typeof data.name === "string" && data.name.trim().length > 0 ? data.name.trim() : "Искатель",
    avatarUrl: typeof data.picture === "string" ? data.picture : null,
  };
}