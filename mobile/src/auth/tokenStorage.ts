import * as Keychain from 'react-native-keychain';

const SERVICE = 'arcana.mobile.session';

export type StoredSession = {
  accessToken: string;
  refreshToken: string;
};

export async function saveSession(session: StoredSession): Promise<void> {
  await Keychain.setGenericPassword('session', JSON.stringify(session), {
    service: SERVICE,
    accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
  });
}

export async function loadSession(): Promise<StoredSession | null> {
  const credentials = await Keychain.getGenericPassword({ service: SERVICE });

  if (!credentials || credentials === false) {
    return null;
  }

  try {
    const parsed = JSON.parse(credentials.password) as StoredSession;

    if (
      typeof parsed.accessToken === 'string' &&
      typeof parsed.refreshToken === 'string'
    ) {
      return parsed;
    }

    return null;
  } catch {
    return null;
  }
}

export async function clearSession(): Promise<void> {
  await Keychain.resetGenericPassword({ service: SERVICE });
}