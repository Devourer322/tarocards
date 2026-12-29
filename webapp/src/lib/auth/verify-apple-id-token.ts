import { createRemoteJWKSet, jwtVerify } from "jose";

export type AppleIdTokenProfile = {
  appleId: string;
  email: string | null;
  name: string;
};

type AppleJwtPayload = {
  sub?: string;
  email?: string;
  email_verified?: boolean | string;
};

const APPLE_ISSUER = "https://appleid.apple.com";
const APPLE_JWKS = createRemoteJWKSet(new URL(`${APPLE_ISSUER}/auth/keys`));

function getAppleBundleAudience(): string | null {
  const value = process.env.APPLE_BUNDLE_ID?.trim();

  return value && value.length > 0 ? value : null;
}

function normalizeAppleName(fullName?: { givenName?: string | null; familyName?: string | null }): string {
  const parts = [fullName?.givenName, fullName?.familyName].filter(
    (part): part is string => typeof part === "string" && part.trim().length > 0,
  );

  if (parts.length === 0) {
    return "Искатель";
  }

  return parts.join(" ").trim();
}

export async function verifyAppleIdToken(
  identityToken: string,
  fullName?: { givenName?: string | null; familyName?: string | null },
): Promise<AppleIdTokenProfile | null> {
  const trimmed = identityToken.trim();
  const audience = getAppleBundleAudience();

  if (trimmed.length === 0 || !audience) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(trimmed, APPLE_JWKS, {
      issuer: APPLE_ISSUER,
      audience,
    });

    const claims = payload as AppleJwtPayload;

    if (typeof claims.sub !== "string" || claims.sub.length === 0) {
      return null;
    }

    const emailVerified = claims.email_verified;

    const emailOk =
      emailVerified === true ||
      emailVerified === "true" ||
      emailVerified === undefined;

    const email =
      emailOk && typeof claims.email === "string" && claims.email.trim().length > 0
        ? claims.email.trim()
        : null;

    return {
      appleId: claims.sub,
      email,
      name: normalizeAppleName(fullName),
    };
  } catch {
    return null;
  }
}