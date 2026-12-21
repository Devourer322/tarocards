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
  if (missing.length === 0) {
    return;
  }

  console.error(
    `[auth] ${context}: не заданы переменные окружения: ${missing.join(", ")}. ` +
      "Создайте .env.local по шаблону docs/env.local.template и перезапустите dev-сервер."
  );
}