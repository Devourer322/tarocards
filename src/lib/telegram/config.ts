const DEFAULT_INIT_DATA_TTL_SEC = 86_400;

export type TelegramAuthConfig = {
  enabled: boolean;
  botToken: string | null;
  initDataTtlSec: number;
};

export function getTelegramAuthConfig(): TelegramAuthConfig {
  const flag = process.env.TELEGRAM_MINI_APP_ENABLED;
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim() ?? "";

  if (flag === "false") {
    return { enabled: false, botToken: null, initDataTtlSec: DEFAULT_INIT_DATA_TTL_SEC };
  }

  if (!botToken) {
    return { enabled: false, botToken: null, initDataTtlSec: DEFAULT_INIT_DATA_TTL_SEC };
  }

  const rawTtl = process.env.TELEGRAM_INIT_DATA_TTL_SEC;
  const parsedTtl = rawTtl ? Number.parseInt(rawTtl, 10) : DEFAULT_INIT_DATA_TTL_SEC;
  const initDataTtlSec =
    Number.isFinite(parsedTtl) && parsedTtl > 0 ? parsedTtl : DEFAULT_INIT_DATA_TTL_SEC;

  return { enabled: true, botToken, initDataTtlSec };
}

export function isTelegramMiniAppEnabledOnClient(): boolean {
  if (process.env.NEXT_PUBLIC_TELEGRAM_MINI_APP_ENABLED === "false") {
    return false;
  }

  return process.env.NEXT_PUBLIC_TELEGRAM_MINI_APP_ENABLED === "true";
}