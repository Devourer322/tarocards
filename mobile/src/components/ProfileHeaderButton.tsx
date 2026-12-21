import React from 'react';
import { ActivityIndicator, Image, Pressable, StyleSheet, Text } from 'react-native';
import { useAuth } from '../auth/AuthContext';

function displayName(username: string): string {
  const trimmed = username.trim();
  if (trimmed.length === 0) {
    return '…';
  }

  return trimmed.length > 14 ? `${trimmed.slice(0, 13)}…` : trimmed;
}

type Props = {
  onPress: () => void;
};

export function ProfileHeaderButton({ onPress }: Props) {
  const { user, loading, isGuest } = useAuth();

  if (loading || !user) {
    return <ActivityIndicator color="#e8c547" style={styles.spinner} />;
  }

  const label = isGuest ? 'Войти' : displayName(user.username);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.root, isGuest ? styles.guest : styles.signedIn, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={isGuest ? 'Открыть профиль' : `Профиль: ${user.username}`}
    >
      {!isGuest && user.avatarUrl ? (
        <Image source={{ uri: user.avatarUrl }} style={styles.avatar} />
      ) : null}
      <Text style={[styles.label, isGuest ? styles.guestLabel : styles.signedInLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  spinner: { marginRight: 12 },
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
    maxWidth: 160,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
  },
  guest: {
    backgroundColor: '#e2c29d',
    borderColor: '#e2c29d',
  },
  signedIn: {
    backgroundColor: 'rgba(212, 165, 116, 0.15)',
    borderColor: 'rgba(212, 165, 116, 0.35)',
  },
  pressed: { opacity: 0.85 },
  avatar: {
    width: 22,
    height: 22,
    borderRadius: 11,
    marginRight: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
  },
  guestLabel: {
    color: '#0a0118',
  },
  signedInLabel: {
    color: '#e8c99a',
  },
});