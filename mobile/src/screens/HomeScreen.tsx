import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CATEGORY_LABELS } from '../practices/implemented-readings';
import { practicesByCategory } from '../practices/practice-catalog';
import type { RootStackParamList } from '../navigation/types';

export function HomeScreen() {
  const tabNavigation = useNavigation();
  const stackNav = tabNavigation.getParent<NativeStackNavigationProp<RootStackParamList>>();

  const sections = practicesByCategory();

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Text style={styles.sub}>19 раскладов — как на сайте</Text>

      {sections.map((section) => (
        <View key={section.category} style={styles.section}>
          <Text style={styles.sectionTitle}>{CATEGORY_LABELS[section.category]}</Text>
          {section.items.map((item) => (
            <Pressable
              key={item.id}
              style={styles.row}
              onPress={() => stackNav?.navigate('Practice', { readingId: item.id })}
            >
              <Text style={styles.rowTitle}>{item.title}</Text>
              <Text style={styles.rowHint}>открыть</Text>
            </Pressable>
          ))}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#120a1c' },
  content: { padding: 16, paddingBottom: 32 },
  sub: { color: '#8f7dad', marginBottom: 16 },
  section: { marginBottom: 20 },
  sectionTitle: {
    color: '#e8c547',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  row: {
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: '#1e1230',
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowTitle: { color: '#efe2ff', fontSize: 16, flex: 1, paddingRight: 8 },
  rowHint: { color: '#a894c9', fontSize: 13 },
});