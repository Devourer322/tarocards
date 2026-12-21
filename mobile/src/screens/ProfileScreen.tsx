import React, { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../auth/AuthContext';

export function ProfileScreen() {
  const { user, loading, isGuest, signInWithGoogle, signOut } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (loading || !user) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color="#e8c547" />
      </View>
    );
  }

  const onGoogle = async () => {
    setError(null);
    setBusy(true);

    try {
      await signInWithGoogle();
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
            История и доступ сохранятся на этом устройстве. Вход через Google перенесёт гостевые
            результаты в ваш аккаунт.
          </Text>
          <Pressable style={styles.primaryButton} onPress={() => void onGoogle()} disabled={busy}>
            {busy ? (
              <ActivityIndicator color="#1a1028" />
            ) : (
              <Text style={styles.primaryButtonText}>Войти через Google</Text>
            )}
          </Pressable>
          {error ? <Text style={styles.error}>{error}</Text> : null}
        </View>
      ) : null}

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
  error: { marginTop: 12, color: '#ff8a8a' },
  button: {
    marginTop: 24,
    backgroundColor: '#3a2558',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: { color: '#f5e6c8', fontWeight: '600' },
});