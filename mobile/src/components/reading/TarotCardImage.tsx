import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { getTarotImageSource } from '../../lib/tarot/tarotImageSources.generated';

type Props = {
  cardId: string;
  cardName?: string;
  compact?: boolean;
};

export function TarotCardImage({ cardId, cardName, compact }: Props) {
  const source = getTarotImageSource(cardId);

  if (!source) {
    return (
      <View style={[styles.placeholder, compact && styles.compact]}>
        <Text style={styles.placeholderText}>{cardName ?? cardId}</Text>
      </View>
    );
  }

  return (
    <Image
      source={source}
      style={[styles.image, compact && styles.compact]}
      resizeMode="cover"
      accessibilityLabel={cardName ?? cardId}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    aspectRatio: 2 / 3,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(232, 197, 71, 0.35)',
  },
  compact: {
    maxWidth: 108,
  },
  placeholder: {
    width: '100%',
    aspectRatio: 2 / 3,
    maxWidth: 140,
    borderRadius: 10,
    backgroundColor: '#2a1a40',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
  },
  placeholderText: {
    color: '#a894c9',
    fontSize: 12,
    textAlign: 'center',
  },
});