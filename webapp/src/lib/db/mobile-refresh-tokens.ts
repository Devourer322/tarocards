import { createHash, randomBytes } from "node:crypto";
import { prisma } from "@/lib/db/prisma";

export const MOBILE_REFRESH_TTL_MS = 30 * 24 * 60 * 60 * 1000;

export function hashRefreshToken(raw: string): string {
  return createHash("sha256").update(raw).digest("hex");
}

export function generateRefreshTokenRaw(): string {
  return randomBytes(32).toString("base64url");
}

export async function storeRefreshToken(userId: string, raw: string): Promise<Date> {
  const expiresAt = new Date(Date.now() + MOBILE_REFRESH_TTL_MS);

  await prisma.mobileRefreshToken.create({
    data: {
      userId,
      tokenHash: hashRefreshToken(raw),
      expiresAt,
    },
  });

  return expiresAt;
}

export async function revokeRefreshTokenRaw(raw: string): Promise<void> {
  const tokenHash = hashRefreshToken(raw);

  await prisma.mobileRefreshToken.deleteMany({
    where: { tokenHash },
  });
}

/** Rotation: удаляет старый refresh и выдаёт новый для того же пользователя. */
export async function rotateRefreshToken(
  raw: string,
): Promise<{ userId: string; newRefreshRaw: string } | null> {
  const tokenHash = hashRefreshToken(raw);
  const row = await prisma.mobileRefreshToken.findUnique({
    where: { tokenHash },
  });

  if (!row) {
    return null;
  }

  if (row.expiresAt.getTime() < Date.now()) {
    await prisma.mobileRefreshToken.delete({ where: { id: row.id } });
    return null;
  }

  await prisma.mobileRefreshToken.delete({ where: { id: row.id } });

  const newRefreshRaw = generateRefreshTokenRaw();
  await storeRefreshToken(row.userId, newRefreshRaw);

  return { userId: row.userId, newRefreshRaw };
}