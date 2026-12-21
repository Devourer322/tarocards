export type TelegramWebAppUser = {
  telegramId: string;
  firstName: string;
  lastName: string | null;
  username: string | null;
  photoUrl: string | null;
};

type RawTelegramUser = {
  id?: number;
  first_name?: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
};

export function parseTelegramUserFromInitData(params: URLSearchParams): TelegramWebAppUser | null {
  const rawUser = params.get("user");
  if (!rawUser) {
    return null;
  }

  let parsed: RawTelegramUser;

  try {
    parsed = JSON.parse(rawUser) as RawTelegramUser;
  } catch {
    return null;
  }

  if (typeof parsed.id !== "number" || !Number.isFinite(parsed.id)) {
    return null;
  }

  const firstName =
    typeof parsed.first_name === "string" && parsed.first_name.trim().length > 0
      ? parsed.first_name.trim()
      : "Искатель";

  return {
    telegramId: String(parsed.id),
    firstName,
    lastName:
      typeof parsed.last_name === "string" && parsed.last_name.trim().length > 0
        ? parsed.last_name.trim()
        : null,
    username:
      typeof parsed.username === "string" && parsed.username.trim().length > 0
        ? parsed.username.trim()
        : null,
    photoUrl:
      typeof parsed.photo_url === "string" && parsed.photo_url.trim().length > 0
        ? parsed.photo_url.trim()
        : null,
  };
}

export function buildTelegramDisplayName(user: TelegramWebAppUser): string {
  if (user.username) {
    return user.username;
  }

  if (user.lastName) {
    return `${user.firstName} ${user.lastName}`;
  }

  return user.firstName;
}