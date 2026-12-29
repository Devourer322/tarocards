import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Platform } from 'react-native';
import {
  GoogleSignin,
  isCancelledResponse,
  isSuccessResponse,
} from '@react-native-google-signin/google-signin';
import {
  configureGoogleSignIn,
  isGoogleSignInConfigured,
} from './configureGoogleSignIn';
import appleAuth from '@invertase/react-native-apple-authentication';
import {
  getMe,
  loginAsGuest,
  loginWithAppleIdentityToken,
  loginWithGoogleIdToken,
  logoutMobile,
} from '../api/client';
import type { PublicUser } from '../api/types';
import { clearSession, loadSession } from './tokenStorage';

type AuthState = {
  user: PublicUser | null;
  loading: boolean;
  bootError: string | null;
  isGuest: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithApple: () => Promise<void>;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<void>;
  applyUser: (user: PublicUser) => void;
};

const AuthContext = createContext<AuthState | undefined>(undefined);

async function ensureSessionUser(): Promise<PublicUser> {
  const session = await loadSession();

  if (session) {
    try {
      return await getMe();
    } catch {
      await clearSession();
    }
  }

  const auth = await loginAsGuest();
  return auth.user;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<PublicUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [bootError, setBootError] = useState<string | null>(null);
  const userRef = useRef<PublicUser | null>(null);

  useEffect(() => {
    userRef.current = user;
  }, [user]);

  const applyUser = useCallback((next: PublicUser) => {
    setUser(next);
    setBootError(null);
  }, []);

  const refreshUser = useCallback(async () => {
    setBootError(null);
    const showBootScreen = userRef.current === null;

    if (showBootScreen) {
      setLoading(true);
    }

    try {
      const me = await ensureSessionUser();
      setUser(me);
    } catch (e) {
      setUser(null);
      setBootError(e instanceof Error ? e.message : 'Не удалось войти');
    } finally {
      if (showBootScreen) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    void refreshUser();
  }, [refreshUser]);

  const signInWithGoogle = useCallback(async () => {
    if (!isGoogleSignInConfigured()) {
      const hint =
        Platform.OS === 'ios'
          ? 'Задайте GOOGLE_WEB_CLIENT_ID и GOOGLE_IOS_CLIENT_ID в mobile/.env и пересоберите приложение.'
          : 'Задайте GOOGLE_WEB_CLIENT_ID в mobile/.env и пересоберите приложение.';
      throw new Error(hint);
    }

    configureGoogleSignIn();

    if (Platform.OS === 'android') {
      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    }
    const result = await GoogleSignin.signIn();

    if (isCancelledResponse(result)) {
      throw new Error('Вход через Google отменён');
    }

    if (!isSuccessResponse(result)) {
      throw new Error('Не удалось войти через Google');
    }

    let idToken = result.data.idToken;
    if (!idToken) {
      try {
        const tokens = await GoogleSignin.getTokens();
        idToken = tokens.idToken;
      } catch {
        // ниже — понятная ошибка
      }
    }

    if (!idToken) {
      throw new Error(
        'Google не выдал idToken. В mobile/.env укажите Web client ID (…btjo…), Android client (…guhf…) только в AUTH_GOOGLE_ANDROID_CLIENT_ID на сервере.',
      );
    }

    const auth = await loginWithGoogleIdToken(idToken);
    setUser(auth.user);
    setBootError(null);
  }, []);

  const signInWithApple = useCallback(async () => {
    if (Platform.OS !== 'ios' || !appleAuth.isSupported) {
      throw new Error('Вход через Apple доступен только на iOS');
    }

    try {
      const result = await appleAuth.performRequest({
        requestedOperation: appleAuth.Operation.LOGIN,
        requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
      });

      const identityToken = result.identityToken;

      if (!identityToken) {
        throw new Error('Apple не выдал identityToken');
      }

      const auth = await loginWithAppleIdentityToken(identityToken, result.fullName ?? undefined);
      setUser(auth.user);
      setBootError(null);
    } catch (e) {
      if (e && typeof e === 'object' && 'code' in e && e.code === appleAuth.Error.CANCELED) {
        throw new Error('Вход через Apple отменён');
      }

      throw e;
    }
  }, []);

  const signOut = useCallback(async () => {
    await logoutMobile();

    try {
      await GoogleSignin.signOut();
    } catch {
      // already signed out
    }

    const auth = await loginAsGuest();
    setUser(auth.user);
  }, []);

  const isGuest = user?.isGuest ?? false;

  const value = useMemo(
    () => ({
      user,
      loading,
      bootError,
      isGuest,
      signInWithGoogle,
      signInWithApple,
      signOut,
      refreshUser,
      applyUser,
    }),
    [
      user,
      loading,
      bootError,
      isGuest,
      signInWithGoogle,
      signInWithApple,
      signOut,
      refreshUser,
      applyUser,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error('useAuth вне AuthProvider');
  }

  return ctx;
}