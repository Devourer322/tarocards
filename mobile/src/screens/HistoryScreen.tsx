import React, { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { listPractices } from '../api/client';
import type { PracticeListItem } from '../api/types';

function readSummary(result: Record<string, unknown>): string {
  if (typeof result.summary === 'string') {
    return result.summary;
  }

  return '—';
}

export function HistoryScreen() {
  const [items, setItems] = useState<PracticeListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);

    try {
      const practices = await listPractices();
      setItems(practices);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ошибка загрузки');
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      void load();
    }, [load]),
  );

  if (loading && items.length === 0) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color="#e8c547" />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={() => void load()} />}
        ListEmptyComponent={<Text style={styles.empty}>Пока нет сохранённых практик</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.practiceId}</Text>
            <Text style={styles.cardMeta}>{new Date(item.createdAt).toLocaleString('ru-RU')}</Text>
            <Text style={styles.cardSummary} numberOfLines={3}>
              {readSummary(item.result)}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#120a1c', padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#120a1c' },
  error: { color: '#ff8a8a', marginBottom: 8 },
  empty: { color: '#a894c9', textAlign: 'center', marginTop: 32 },
  card: {
    backgroundColor: '#1e1230',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  cardTitle: { color: '#f5e6c8', fontWeight: '600' },
  cardMeta: { color: '#8f7dad', fontSize: 12, marginVertical: 4 },
  cardSummary: { color: '#ddd0f0', lineHeight: 20 },
});