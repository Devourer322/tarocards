import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { TarotCardImage } from './TarotCardImage';

type TarotCardRow = {
  cardId: string;
  cardName?: string;
  positionLabel?: string;
};

type CelticPosition = {
  cardId: string;
  cardName?: string;
  label?: string;
};

type RuneRow = {
  runeId?: string;
  name?: string;
  symbol?: string;
  positionLabel?: string;
};

type Props = {
  extras: Record<string, unknown> | null;
};

function asTarotCards(value: unknown): TarotCardRow[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value
    .map((item) => {
      if (!item || typeof item !== 'object') {
        return null;
      }
      const row = item as Record<string, unknown>;
      const cardId = row.cardId;
      if (typeof cardId !== 'string') {
        return null;
      }
      return {
        cardId,
        cardName: typeof row.cardName === 'string' ? row.cardName : undefined,
        positionLabel:
          typeof row.positionLabel === 'string' ? row.positionLabel : undefined,
      };
    })
    .filter((x): x is TarotCardRow => x !== null);
}

function asCelticPositions(value: unknown): CelticPosition[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value
    .map((item) => {
      if (!item || typeof item !== 'object') {
        return null;
      }
      const row = item as Record<string, unknown>;
      const cardId = row.cardId;
      if (typeof cardId !== 'string') {
        return null;
      }
      return {
        cardId,
        cardName: typeof row.cardName === 'string' ? row.cardName : undefined,
        label: typeof row.label === 'string' ? row.label : undefined,
      };
    })
    .filter((x): x is CelticPosition => x !== null);
}

function asRunes(value: unknown): RuneRow[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value
    .map((item) => {
      if (!item || typeof item !== 'object') {
        return null;
      }
      const row = item as Record<string, unknown>;
      return {
        runeId: typeof row.runeId === 'string' ? row.runeId : undefined,
        name: typeof row.name === 'string' ? row.name : undefined,
        symbol: typeof row.symbol === 'string' ? row.symbol : undefined,
        positionLabel:
          typeof row.positionLabel === 'string' ? row.positionLabel : undefined,
      };
    })
    .filter((x): x is RuneRow => x !== null);
}

function RuneGlyph({ symbol, name, subtitle }: { symbol: string; name?: string; subtitle?: string }) {
  return (
    <View style={styles.runeBlock}>
      {subtitle ? <Text style={styles.positionLabel}>{subtitle}</Text> : null}
      <Text style={styles.runeSymbol}>{symbol}</Text>
      {name ? <Text style={styles.cardCaption}>{name}</Text> : null}
    </View>
  );
}

function TarotThreeCardPager({ cards }: { cards: TarotCardRow[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardsKey = cards.map((c) => c.cardId).join('|');

  useEffect(() => {
    setActiveIndex(0);
  }, [cardsKey]);

  const active = cards[activeIndex] ?? cards[0];
  if (!active) {
    return null;
  }

  return (
    <View style={styles.section}>
      <View style={styles.pagerTabs} accessibilityRole="tablist">
        {cards.map((card, index) => {
          const selected = activeIndex === index;
          return (
            <Pressable
              key={`${card.cardId}-${index}`}
              style={[styles.pagerTab, selected && styles.pagerTabActive]}
              onPress={() => setActiveIndex(index)}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              accessibilityLabel={
                card.positionLabel ? `${index + 1}. ${card.positionLabel}` : `Карта ${index + 1}`
              }
            >
              <Text style={[styles.pagerTabNum, selected && styles.pagerTabNumActive]}>
                {index + 1}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <View style={styles.cardSingle}>
        {active.positionLabel ? (
          <Text style={styles.positionLabelLarge}>{active.positionLabel}</Text>
        ) : null}
        <TarotCardImage cardId={active.cardId} cardName={active.cardName} size="medium" />
        {active.cardName ? <Text style={styles.cardCaption}>{active.cardName}</Text> : null}
      </View>
    </View>
  );
}

export function ReadingResultPanel({ extras }: Props) {
  if (!extras) {
    return null;
  }

  const tarotCards = asTarotCards(extras.cards);
  if (tarotCards.length > 0) {
    if (tarotCards.length === 3) {
      return <TarotThreeCardPager cards={tarotCards} />;
    }

    return (
      <View style={styles.section}>
        <View style={tarotCards.length > 1 ? styles.cardGrid : styles.cardSingle}>
          {tarotCards.map((card) => (
            <View key={`${card.cardId}-${card.positionLabel ?? ''}`} style={styles.cardCell}>
              {card.positionLabel ? (
                <Text style={styles.positionLabel}>{card.positionLabel}</Text>
              ) : null}
              <TarotCardImage
                cardId={card.cardId}
                cardName={card.cardName}
                compact={tarotCards.length > 1}
              />
              {card.cardName ? <Text style={styles.cardCaption}>{card.cardName}</Text> : null}
            </View>
          ))}
        </View>
      </View>
    );
  }

  const positions = asCelticPositions(extras.positions);
  if (positions.length > 0) {
    return (
      <View style={styles.section}>
        <View style={styles.cardGrid}>
          {positions.map((pos) => (
            <View key={pos.cardId + (pos.label ?? '')} style={styles.cardCell}>
              {pos.label ? <Text style={styles.positionLabel}>{pos.label}</Text> : null}
              <TarotCardImage cardId={pos.cardId} cardName={pos.cardName} compact />
              {pos.cardName ? <Text style={styles.cardCaption}>{pos.cardName}</Text> : null}
            </View>
          ))}
        </View>
      </View>
    );
  }

  const runes = asRunes(extras.runes);
  if (runes.length > 0) {
    return (
      <View style={styles.section}>
        <View style={styles.runeRow}>
          {runes.map((r) =>
            r.symbol ? (
              <RuneGlyph
                key={r.runeId ?? r.symbol}
                symbol={r.symbol}
                name={r.name}
                subtitle={r.positionLabel}
              />
            ) : null,
          )}
        </View>
      </View>
    );
  }

  const singleRune = extras.rune;
  if (singleRune && typeof singleRune === 'object') {
    const r = singleRune as Record<string, unknown>;
    if (typeof r.symbol === 'string') {
      return (
        <View style={styles.section}>
          <RuneGlyph
            symbol={r.symbol}
            name={typeof r.name === 'string' ? r.name : undefined}
          />
        </View>
      );
    }
  }

  return null;
}

const styles = StyleSheet.create({
  section: { marginBottom: 16 },
  pagerTabs: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 16,
  },
  pagerTab: {
    minWidth: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(232, 197, 71, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1e1230',
  },
  pagerTabActive: {
    backgroundColor: '#e8c547',
    borderColor: '#e8c547',
  },
  pagerTabNum: {
    color: '#c9b8e0',
    fontSize: 17,
    fontWeight: '600',
  },
  pagerTabNumActive: {
    color: '#1a1028',
  },
  positionLabelLarge: {
    color: '#e8c547',
    fontSize: 13,
    letterSpacing: 1,
    marginBottom: 10,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  cardSingle: { alignItems: 'center' },
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'center',
  },
  cardCell: {
    width: '30%',
    minWidth: 100,
    maxWidth: 120,
    alignItems: 'center',
  },
  positionLabel: {
    color: '#e8c547',
    fontSize: 11,
    marginBottom: 4,
    textAlign: 'center',
  },
  cardCaption: {
    color: '#c9b8e0',
    fontSize: 11,
    marginTop: 4,
    textAlign: 'center',
  },
  runeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    justifyContent: 'center',
  },
  runeBlock: { alignItems: 'center', minWidth: 72 },
  runeSymbol: {
    fontSize: 48,
    color: '#f5e6c8',
    marginVertical: 4,
  },
});