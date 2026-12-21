import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { GOOGLE_WEB_CLIENT_ID } from '../config/env';
import { getMe, loginAsGuest, loginWithGoogleIdToken, logoutMobile } from '../api/client';
import type { PublicUser } from '../api/types';
import { clearSession, loadSession } from './tokenStorage';

type AuthState = {
  user: PublicUser | null;
  loading: boolean;
  bootError: string | null;
  isGuest: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<void>;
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

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: GOOGLE_WEB_CLIENT_ID || undefined,
      offlineAccess: false,
    });
  }, []);

  const refreshUser = useCallback(async () => {
    setBootError(null);
    setLoading(true);

    try {
      const me = await ensureSessionUser();
      setUser(me);
    } catch (e) {
      setUser(null);
      setBootError(e instanceof Error ? e.message : 'Не удалось войти');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshUser();
  }, [refreshUser]);

  const signInWithGoogle = useCallback(async () => {
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    const result = await GoogleSignin.signIn();
    const idToken = result.data?.idToken;

    if (!idToken) {
      throw new Error('Google idToken отсутствует');
    }

    const auth = await loginWithGoogleIdToken(idToken);
    setUser(auth.user);
    setBootError(null);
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
      signOut,
      refreshUser,
    }),
    [user, loading, bootError, isGuest, signInWithGoogle, signOut, refreshUser],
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