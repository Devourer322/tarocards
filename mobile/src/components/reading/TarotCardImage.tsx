import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { getTarotImageSource } from '../../lib/tarot/tarotImageSources.generated';

type CardSize = 'compact' | 'medium' | 'large';

type Props = {
  cardId: string;
  cardName?: string;
  /** @deprecated use size */
  compact?: boolean;
  size?: CardSize;
};

function resolveSize(compact: boolean | undefined, size: CardSize | undefined): CardSize {
  if (size) {
    return size;
  }
  return compact ? 'compact' : 'large';
}

export function TarotCardImage({ cardId, cardName, compact, size }: Props) {
  const resolved = resolveSize(compact, size);
  const source = getTarotImageSource(cardId);

  if (!source) {
    return (
      <View style={[styles.placeholder, styles[resolved]]}>
        <Text style={styles.placeholderText}>{cardName ?? cardId}</Text>
      </View>
    );
  }

  return (
    <Image
      source={source}
      style={[styles.image, styles[resolved]]}
      resizeMode="cover"
      accessibilityLabel={cardName ?? cardId}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    aspectRatio: 2 / 3,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(232, 197, 71, 0.35)',
  },
  compact: {
    width: 108,
  },
  medium: {
    width: 220,
  },
  large: {
    width: '100%',
    maxWidth: 280,
  },
  placeholder: {
    aspectRatio: 2 / 3,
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