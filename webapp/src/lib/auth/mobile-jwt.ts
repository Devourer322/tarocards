import { SignJWT, jwtVerify } from "jose";

export const MOBILE_ACCESS_TTL_SEC = 15 * 60;

function getMobileJwtSecret(): Uint8Array {
  const secret = process.env.MOBILE_JWT_SECRET ?? process.env.AUTH_SECRET;

  if (!secret || secret.trim().length === 0) {
    throw new Error("AUTH_SECRET (or MOBILE_JWT_SECRET) is required for mobile JWT");
  }

  return new TextEncoder().encode(secret);
}

export async function signMobileAccessToken(
  userId: string,
): Promise<{ token: string; expiresIn: number }> {
  const expiresIn = MOBILE_ACCESS_TTL_SEC;
  const token = await new SignJWT({ typ: "mobile_access" })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime(`${expiresIn}s`)
    .sign(getMobileJwtSecret());

  return { token, expiresIn };
}

export async function verifyMobileAccessToken(token: string): Promise<string | null> {
  try {
    const { payload } = await jwtVerify(token, getMobileJwtSecret());

    if (payload.typ !== "mobile_access" || typeof payload.sub !== "string") {
      return null;
    }

    return payload.sub;
  } catch {
    return null;
  }
}