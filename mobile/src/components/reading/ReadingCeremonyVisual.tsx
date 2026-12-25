import React, { useEffect, useRef } from 'react';
import { Animated, Image, StyleSheet, Text, View } from 'react-native';
import type { PracticeCategory } from '../../practices/implemented-readings';
import { TAROT_CARD_BACK_SOURCE } from '../../lib/tarot/tarotImageSources.generated';
import { TarotCardImage } from './TarotCardImage';

type Props = {
  category: PracticeCategory;
  phase: 'prepare' | 'spin' | 'lock';
  focalValue: string;
  /** Лицо выбранной карты (онбординг / карта дня с выбором). */
  revealedTarotCardId?: string | null;
};

const ASTRO_SYMBOLS = ['✦', '☽', '✧', '☉'] as const;

export function ReadingCeremonyVisual({
  category,
  phase,
  focalValue,
  revealedTarotCardId,
}: Props) {
  const pulse = useRef(new Animated.Value(0)).current;
  const spin = useRef(new Animated.Value(0)).current;
  const wobble = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 1400, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0, duration: 1400, useNativeDriver: true }),
      ]),
    );
    const spinLoop = Animated.loop(
      Animated.timing(spin, { toValue: 1, duration: 9000, useNativeDriver: true }),
    );
    const wobbleLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(wobble, { toValue: 1, duration: 1200, useNativeDriver: true }),
        Animated.timing(wobble, { toValue: -1, duration: 1200, useNativeDriver: true }),
      ]),
    );

    pulseLoop.start();
    if (category !== 'tarot') {
      spinLoop.start();
    }
    if (category === 'tarot') {
      wobbleLoop.start();
    }

    return () => {
      pulseLoop.stop();
      spinLoop.stop();
      wobbleLoop.stop();
    };
  }, [category, pulse, spin, wobble]);

  const ringScale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.06],
  });
  const ringOpacity = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.35, 0.65],
  });
  const rotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });
  const cardRotate = wobble.interpolate({
    inputRange: [-1, 1],
    outputRange: ['-3deg', '3deg'],
  });
  const cardLift = wobble.interpolate({
    inputRange: [-1, 1],
    outputRange: [0, -6],
  });

  if (category === 'tarot') {
    if (phase === 'lock' && revealedTarotCardId) {
      return (
        <View style={styles.tarotRevealSlot}>
          <TarotCardImage cardId={revealedTarotCardId} size="medium" />
        </View>
      );
    }

    return (
      <Animated.View
        style={[
          styles.tarotWrap,
          { transform: [{ rotate: cardRotate }, { translateY: cardLift }] },
        ]}
      >
        <Image source={TAROT_CARD_BACK_SOURCE} style={styles.tarotCard} resizeMode="cover" />
      </Animated.View>
    );
  }

  return (
    <View style={styles.orbWrap}>
      <Animated.View
        style={[
          styles.ringOuter,
          { transform: [{ scale: ringScale }], opacity: ringOpacity },
        ]}
      />
      <Animated.View style={[styles.ringInner, { transform: [{ rotate }] }]}>
        {category === 'astrology'
          ? ASTRO_SYMBOLS.map((symbol) => (
              <Text key={symbol} style={styles.orbitSymbol}>
                {symbol}
              </Text>
            ))
          : null}
      </Animated.View>
      <View style={[styles.focal, phase === 'lock' && styles.focalLock]}>
        <Text style={styles.focalText}>{focalValue}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tarotRevealSlot: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tarotWrap: {
    width: 200,
    aspectRatio: 2 / 3,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(232, 197, 71, 0.35)',
  },
  tarotCard: {
    width: '100%',
    height: '100%',
  },
  orbWrap: {
    width: 220,
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringOuter: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 1,
    borderColor: 'rgba(232, 197, 71, 0.25)',
  },
  ringInner: {
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: 95,
    borderWidth: 1,
    borderColor: 'rgba(168, 148, 201, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbitSymbol: {
    position: 'absolute',
    color: 'rgba(232, 197, 71, 0.7)',
    fontSize: 16,
  },
  focal: {
    width: 108,
    height: 108,
    borderRadius: 54,
    backgroundColor: 'rgba(42, 26, 64, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(232, 197, 71, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  focalLock: {
    borderColor: 'rgba(232, 197, 71, 0.65)',
    shadowColor: '#e8c547',
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  focalText: {
    color: '#f5e6c8',
    fontSize: 42,
    fontWeight: '600',
  },
});