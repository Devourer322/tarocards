import NextAuth from "next-auth";
import type { Provider } from "next-auth/providers";
import Google from "next-auth/providers/google";
import { applyDbUserToToken } from "@/lib/auth/apply-db-user-to-token";
import { createTelegramCredentialsProvider } from "@/lib/auth/telegram-credentials-provider";
import { logAuthConfigGap, logTelegramConfigGap } from "@/lib/auth/ensure-config";
import { getTelegramAuthConfig } from "@/lib/telegram/config";
import { findOrCreateGoogleUser, getUserById } from "@/lib/db/users";

if (process.env.NODE_ENV !== "production") {
  logAuthConfigGap("инициализация Auth");
  logTelegramConfigGap("инициализация Auth");
}

const authProviders: Provider[] = [Google];
const telegramAuth = getTelegramAuthConfig();

if (telegramAuth.enabled) {
  authProviders.push(createTelegramCredentialsProvider());
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: authProviders,
  session: {
    strategy: "jwt",
  },
  trustHost: true,
  callbacks: {
    async jwt({ token, account, profile, user }) {
      if (account?.provider === "google" && account.providerAccountId) {
        const dbUser = await findOrCreateGoogleUser({
          googleId: account.providerAccountId,
          email: typeof token.email === "string" ? token.email : null,
          name:
            (typeof profile?.name === "string" && profile.name) ||
            (typeof token.name === "string" && token.name) ||
            "Искатель",
          avatarUrl:
            (typeof profile?.picture === "string" && profile.picture) ||
            (typeof token.picture === "string" ? token.picture : null),
        });

        applyDbUserToToken(token, dbUser);
      }

      if (account?.provider === "telegram" && typeof user?.id === "string") {
        const dbUser = await getUserById(user.id);
        if (dbUser) {
          applyDbUserToToken(token, dbUser);
        }
      }

      return token;
    },
    async session({ session, token }) {
      if (typeof token.userId === "string") {
        const dbUser = await getUserById(token.userId);

        if (dbUser) {
          session.user.id = dbUser.id;
          session.user.username = dbUser.username;
          session.user.email = dbUser.email ?? session.user.email ?? null;
          session.user.googleId = dbUser.googleId;
          session.user.avatarUrl = dbUser.avatarUrl;
          session.user.telegramId = dbUser.telegramId;
          session.user.availablePractice = dbUser.availablePractice;
          session.user.birthDate = dbUser.birthDate;
          session.user.createdAt = dbUser.createdAt;
          session.user.name = dbUser.username;
          session.user.image = dbUser.avatarUrl;
        }
      }

      return session;
    },
  },
});
