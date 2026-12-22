import React, { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { getCategoryTabMeta } from '../navigation/tab-config';
import type { PracticeCategory } from '../practices/implemented-readings';
import { PRACTICE_CATALOG } from '../practices/practice-catalog';
import type { RootStackParamList } from '../navigation/types';
import { PracticeAccessBadge } from '../components/reading/PracticeAccessBadge';
import { useReadingAccess } from '../hooks/useReadingAccess';
import { PremiumUpsellModal } from '../components/subscription/PremiumUpsellModal';
import { useAuth } from '../auth/AuthContext';
import { isPracticePremiumLocked } from '../lib/reading/isPremiumLocked';

type Props = {
  category: PracticeCategory;
};

export function PracticeCategoryScreen({ category }: Props) {
  const tabNavigation = useNavigation();
  const stackNav = tabNavigation.getParent<NativeStackNavigationProp<RootStackParamList>>();
  const meta = getCategoryTabMeta(category);
  const items = PRACTICE_CATALOG.filter((p) => p.category === category);
  const { user, loading: authLoading } = useAuth();
  const { access, refresh } = useReadingAccess();
  const [upsellTitle, setUpsellTitle] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      void refresh();
    }, [refresh]),
  );

  const onRowPress = (readingId: string, title: string) => {
    if (isPracticePremiumLocked(readingId, user, access[readingId])) {
      setUpsellTitle(title);
      return;
    }
    stackNav?.navigate('Practice', { readingId });
  };

  return (
    <>
      <ScrollView style={styles.root} contentContainerStyle={styles.content}>
        <Text style={styles.symbol} accessibilityElementsHidden>
          {meta.symbol}
        </Text>
        <Text style={styles.blurb}>{meta.description}</Text>

        {items.map((item) => {
          const locked =
            !authLoading && isPracticePremiumLocked(item.id, user, access[item.id]);
          return (
            <Pressable
              key={item.id}
              style={styles.row}
              onPress={() => onRowPress(item.id, item.title)}
            >
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>{item.title}</Text>
                <Text style={styles.rowHint} numberOfLines={1} ellipsizeMode="tail">
                  {item.subtitle}
                </Text>
                <PracticeAccessBadge
                  accessUi={access[item.id]}
                  variant="inline"
                  premiumLocked={locked}
                />
              </View>
              {locked ? (
                <PracticeAccessBadge
                  accessUi={access[item.id]}
                  variant="trailing"
                  premiumLocked
                />
              ) : (
                <Text style={styles.chevron}>›</Text>
              )}
            </Pressable>
          );
        })}
      </ScrollView>

      <PremiumUpsellModal
        visible={upsellTitle !== null}
        practiceTitle={upsellTitle ?? ''}
        onClose={() => setUpsellTitle(null)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0a0118' },
  content: { padding: 16, paddingBottom: 32 },
  symbol: {
    fontSize: 28,
    color: '#e8c547',
    marginBottom: 8,
    textAlign: 'center',
  },
  blurb: {
    color: '#a894c9',
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 8,
  },
  row: {
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(212, 165, 116, 0.2)',
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowText: { flex: 1, paddingRight: 10 },
  rowTitle: { color: '#f5e6c8', fontSize: 16, fontWeight: '600' },
  rowHint: { color: '#8f7dad', fontSize: 13, marginTop: 4, lineHeight: 18 },
  chevron: { color: '#d4a574', fontSize: 22, fontWeight: '300' },
});