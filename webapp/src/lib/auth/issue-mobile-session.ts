import { signMobileAccessToken } from "@/lib/auth/mobile-jwt";
import { generateRefreshTokenRaw, storeRefreshToken } from "@/lib/db/mobile-refresh-tokens";
import { mapUserToPublic, type PublicUser } from "@/lib/db/users";
import type { User } from "@prisma/client";

export type MobileAuthResponse = {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  user: PublicUser;
};

export async function issueMobileSession(dbUser: User): Promise<MobileAuthResponse> {
  const { token: accessToken, expiresIn } = await signMobileAccessToken(dbUser.id);
  const refreshToken = generateRefreshTokenRaw();
  await storeRefreshToken(dbUser.id, refreshToken);

  return {
    accessToken,
    refreshToken,
    expiresIn,
    user: mapUserToPublic(dbUser),
  };
}