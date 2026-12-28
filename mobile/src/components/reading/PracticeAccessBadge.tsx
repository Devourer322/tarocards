import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { ReadingAccessUi } from '../../api/client';
import { ui } from '../../i18n/strings';
import { isPremiumLocked } from '../../lib/reading/isPremiumLocked';

type Props = {
  accessUi: ReadingAccessUi | undefined;
  /** Вместо стрелки перехода в списке */
  variant?: 'corner' | 'inline' | 'trailing';
  premiumLocked?: boolean;
};

export function PracticeAccessBadge({
  accessUi,
  variant = 'inline',
  premiumLocked,
}: Props) {
  const rawBadge = accessUi?.badge;
  const badge =
    rawBadge === 'Доступно с премиумом' || rawBadge?.toLowerCase().includes('премиум')
      ? ui.premiumBadgeShort
      : rawBadge;
  const locked = premiumLocked ?? isPremiumLocked(accessUi);

  if (variant === 'trailing') {
    if (!locked) {
      return null;
    }
    return (
      <View style={styles.trailingBadge} pointerEvents="none">
        <Text style={styles.trailingText}>{ui.premiumBadgeShort}</Text>
      </View>
    );
  }

  if (!badge || locked) {
    return null;
  }

  if (variant === 'corner') {
    return null;
  }

  return (
    <View style={styles.inlineBadge}>
      <Text style={styles.inlineText}>{badge}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  trailingBadge: {
    flexShrink: 0,
    maxWidth: 118,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: 'rgba(26, 16, 40, 0.95)',
    borderWidth: 1,
    borderColor: 'rgba(232, 197, 71, 0.55)',
  },
  trailingText: {
    color: '#e8c547',
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  inlineBadge: {
    alignSelf: 'flex-start',
    marginTop: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    backgroundColor: 'rgba(143, 127, 173, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(168, 148, 201, 0.3)',
  },
  inlineText: {
    color: '#a894c9',
    fontSize: 11,
    lineHeight: 15,
  },
});