import type { User } from "@prisma/client";
import type { JWT } from "next-auth/jwt";

export function applyDbUserToToken(token: JWT, dbUser: User): JWT {
  token.userId = dbUser.id;
  token.username = dbUser.username;
  token.email = dbUser.email;
  token.googleId = dbUser.googleId;
  token.avatarUrl = dbUser.avatarUrl;
  token.telegramId = dbUser.telegramId;
  token.availablePractice = dbUser.availablePractice;
  token.subscriptionPlan =
    "subscriptionPlan" in dbUser && dbUser.subscriptionPlan
      ? dbUser.subscriptionPlan
      : "FREE";
  token.birthDate = dbUser.birthDate?.toISOString() ?? null;
  token.createdAt = dbUser.createdAt.toISOString();
  return token;
}