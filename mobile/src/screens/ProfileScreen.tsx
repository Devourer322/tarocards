import React, { useState } from 'react';
import appleAuth from '@invertase/react-native-apple-authentication';
import { ActivityIndicator, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '../auth/AuthContext';
import type { RootStackParamList } from '../navigation/types';

export function ProfileScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { user, loading, isGuest, signInWithGoogle, signInWithApple, signOut } = useAuth();
  const showAppleSignIn = Platform.OS === 'ios' && appleAuth.isSupported;
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (loading || !user) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color="#e8c547" />
      </View>
    );
  }

  const onSignIn = async (provider: 'google' | 'apple') => {
    setError(null);
    setBusy(true);

    try {
      if (provider === 'google') {
        await signInWithGoogle();
      } else {
        await signInWithApple();
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ошибка входа');
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.root}>
      {isGuest ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Гостевой режим</Text>
        </View>
      ) : null}

      <Text style={styles.name}>{user.username}</Text>
      {user.email ? <Text style={styles.meta}>{user.email}</Text> : null}
      <Text style={styles.meta}>Доступно практик: {user.availablePractice}</Text>
      <Text style={styles.meta}>План: {user.subscriptionPlan}</Text>

      {isGuest ? (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Войти или привязать аккаунт</Text>
          <Text style={styles.cardHint}>
            История и доступ сохранятся на этом устройстве. Вход перенесёт гостевые результаты в
            ваш аккаунт.
          </Text>
          <Pressable
            style={styles.primaryButton}
            onPress={() => void onSignIn('google')}
            disabled={busy}
          >
            {busy ? (
              <ActivityIndicator color="#1a1028" />
            ) : (
              <Text style={styles.primaryButtonText}>Войти через Google</Text>
            )}
          </Pressable>
          {showAppleSignIn ? (
            <Pressable
              style={[styles.secondaryButton, styles.buttonSpacer]}
              onPress={() => void onSignIn('apple')}
              disabled={busy}
            >
              <Text style={styles.secondaryButtonText}>Войти через Apple</Text>
            </Pressable>
          ) : null}
          {error ? <Text style={styles.error}>{error}</Text> : null}
        </View>
      ) : null}

      <Pressable style={styles.linkRow} onPress={() => navigation.navigate('Premium')}>
        <Text style={styles.linkRowTitle}>Подписка Plus</Text>
        <Text style={styles.linkChevron}>›</Text>
      </Pressable>

      <Pressable style={styles.linkRow} onPress={() => navigation.navigate('History')}>
        <Text style={styles.linkRowTitle}>История раскладов</Text>
        <Text style={styles.linkChevron}>›</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={() => void signOut()}>
        <Text style={styles.buttonText}>{isGuest ? 'Новый гостевой профиль' : 'Выйти'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#120a1c', padding: 20 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#120a1c' },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#3a2558',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 12,
  },
  badgeText: { color: '#e8c547', fontSize: 12, fontWeight: '600' },
  name: { color: '#f5e6c8', fontSize: 24, fontWeight: '700', marginBottom: 8 },
  meta: { color: '#c9b8e0', marginBottom: 6 },
  card: {
    marginTop: 20,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#1a1028',
    borderWidth: 1,
    borderColor: '#3a2558',
  },
  cardTitle: { color: '#f5e6c8', fontSize: 16, fontWeight: '600', marginBottom: 8 },
  cardHint: { color: '#a894c9', fontSize: 14, lineHeight: 20, marginBottom: 16 },
  primaryButton: {
    backgroundColor: '#e8c547',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  primaryButtonText: { color: '#1a1028', fontWeight: '600' },
  secondaryButton: {
    backgroundColor: '#f5f5f7',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  secondaryButtonText: { color: '#1a1028', fontWeight: '600' },
  buttonSpacer: { marginTop: 10 },
  error: { marginTop: 12, color: '#ff8a8a' },
  linkRow: {
    marginTop: 20,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: '#1a1028',
    borderWidth: 1,
    borderColor: 'rgba(212, 165, 116, 0.25)',
    flexDirection: 'row',
    alignItems: 'center',
  },
  linkRowTitle: { flex: 1, color: '#f5e6c8', fontSize: 16, fontWeight: '600' },
  linkChevron: { color: '#d4a574', fontSize: 22 },
  button: {
    marginTop: 24,
    backgroundColor: '#3a2558',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: { color: '#f5e6c8', fontWeight: '600' },
});