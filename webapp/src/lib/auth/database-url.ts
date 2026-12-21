/** Проверки DATABASE_URL для понятных логов в dev (без вывода секретов). */

const PLACEHOLDER_USER_PATTERNS = [
  /^postgresql:\/\/USER:PASSWORD@/i,
  /^postgres:\/\/USER:PASSWORD@/i,
  /:PASSWORD@/i,
  /:USER@/i,
];

export function isDatabaseUrlPlaceholder(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return true;
  }

  return PLACEHOLDER_USER_PATTERNS.some((pattern) => pattern.test(trimmed));
}

export function isGoogleClientIdSuspicious(clientId: string, authSecret: string | undefined): boolean {
  const id = clientId.trim();
  if (!/^\d+-[a-z0-9-]+\.apps\.googleusercontent\.com$/i.test(id)) {
    return true;
  }

  const secret = authSecret?.trim();
  if (secret && secret.length > 8 && id.includes(secret)) {
    return true;
  }

  return false;
}