import Credentials from "next-auth/providers/credentials";
import { isPrismaConnectionError } from "@/lib/db/is-prisma-connection-error";
import { findOrCreateDevMockUser } from "@/lib/db/users";

export const DEV_MOCK_GOOGLE_ID = "dev-mock-google-id" as const;

export function isDevLoginEnabled(): boolean {
  return (
    process.env.NODE_ENV !== "production" && process.env.AUTH_DEV_LOGIN === "true"
  );
}

export function createDevCredentialsProvider() {
  return Credentials({
    id: "dev",
    name: "Dev Login",
    credentials: {},
    async authorize() {
      if (!isDevLoginEnabled()) {
        return null;
      }

      try {
        const dbUser = await findOrCreateDevMockUser();

        return {
          id: dbUser.id,
          name: dbUser.username,
          email: dbUser.email,
          image: dbUser.avatarUrl,
        };
      } catch (error) {
        if (isPrismaConnectionError(error)) {
          console.error(
            "[auth] dev login: нет подключения к PostgreSQL. Проверьте DATABASE_URL, " +
              "docker compose up -d postgres и npm run db:push в webapp."
          );
        } else {
          console.error("[auth] dev login: не удалось создать тестового пользователя", error);
        }
        return null;
      }
    },
  });
}