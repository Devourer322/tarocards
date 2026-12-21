import Credentials from "next-auth/providers/credentials";
import { buildTelegramDisplayName, parseTelegramUserFromInitData } from "@/lib/telegram/parse-user";
import { getTelegramAuthConfig } from "@/lib/telegram/config";
import { validateTelegramInitData } from "@/lib/telegram/validate-init-data";
import { findOrCreateTelegramUser } from "@/lib/db/users";

export function createTelegramCredentialsProvider() {
  return Credentials({
    id: "telegram",
    name: "Telegram",
    credentials: {
      initData: { label: "Init Data", type: "text" },
    },
    async authorize(credentials) {
      const config = getTelegramAuthConfig();
      if (!config.enabled || !config.botToken) {
        return null;
      }

      const initData = credentials?.initData;
      if (typeof initData !== "string" || initData.trim().length === 0) {
        return null;
      }

      const validated = validateTelegramInitData(
        initData,
        config.botToken,
        config.initDataTtlSec
      );
      if (!validated) {
        return null;
      }

      const telegramUser = parseTelegramUserFromInitData(validated.params);
      if (!telegramUser) {
        return null;
      }

      const dbUser = await findOrCreateTelegramUser({
        telegramId: telegramUser.telegramId,
        displayName: buildTelegramDisplayName(telegramUser),
        avatarUrl: telegramUser.photoUrl,
      });

      return {
        id: dbUser.id,
        name: dbUser.username,
        email: dbUser.email,
        image: dbUser.avatarUrl,
      };
    },
  });
}