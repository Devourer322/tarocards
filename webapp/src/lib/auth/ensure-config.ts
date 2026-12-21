import {
  isDatabaseUrlPlaceholder,
  isGoogleClientIdSuspicious,
} from "@/lib/auth/database-url";

const REQUIRED_AUTH_ENV = [
  "AUTH_SECRET",
  "AUTH_GOOGLE_ID",
  "AUTH_GOOGLE_SECRET",
  "DATABASE_URL",
] as const;

export function getMissingAuthEnv(): string[] {
  return REQUIRED_AUTH_ENV.filter((key) => {
    const value = process.env[key];
    return typeof value !== "string" || value.trim().length === 0;
  });
}

function logAuthEnvHints(): void {
  const databaseUrl = process.env.DATABASE_URL;
  if (typeof databaseUrl === "string" && isDatabaseUrlPlaceholder(databaseUrl)) {
    console.error(
      "[auth] DATABASE_URL выглядит как шаблон (USER:PASSWORD). " +
        "Поднимите PostgreSQL (см. docker-compose.yml в корне репозитория), " +
        "укажите реальные учётные данные в webapp/.env.local и выполните: npm run db:push"
    );
  }

  const googleId = process.env.AUTH_GOOGLE_ID;
  if (typeof googleId === "string" && googleId.trim().length > 0) {
    if (isGoogleClientIdSuspicious(googleId, process.env.AUTH_SECRET)) {
      console.error(
        "[auth] AUTH_GOOGLE_ID не похож на Client ID из Google Console " +
          "(ожидается вид 123456789-xxxx.apps.googleusercontent.com). " +
          "Не подставляйте туда AUTH_SECRET — скопируйте ID с Credentials → OAuth client."
      );
    }
  }
}

/** Логирует несостыковку env для Mini App в dev. */
export function logTelegramConfigGap(context: string): void {
  if (process.env.NEXT_PUBLIC_TELEGRAM_MINI_APP_ENABLED !== "true") {
    return;
  }

  if (process.env.TELEGRAM_MINI_APP_ENABLED === "false") {
    return;
  }

  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  if (token) {
    return;
  }

  console.error(
    `[telegram] ${context}: задан NEXT_PUBLIC_TELEGRAM_MINI_APP_ENABLED=true, ` +
      "но нет TELEGRAM_BOT_TOKEN — провайдер telegram не будет зарегистрирован."
  );
}

/** Логирует понятную причину 500 на /api/auth/* в dev. */
export function logAuthConfigGap(context: string): void {
  const missing = getMissingAuthEnv();
  if (missing.length > 0) {
    console.error(
      `[auth] ${context}: не заданы переменные окружения: ${missing.join(", ")}. ` +
        "Создайте webapp/.env.local по шаблону docs/env.local.template и перезапустите dev-сервер."
    );
  }

  if (process.env.NODE_ENV !== "production") {
    logAuthEnvHints();
  }
}