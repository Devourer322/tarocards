import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  FlatList,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  buildReadingContext,
  generateReading,
  savePractice,
  fetchBirthCities,
  type BirthCityOption,
} from '../api/client';
import { ui } from '../i18n/strings';
import { getPracticeDefinition } from '../practices/practice-catalog';
import type { ImplementedReadingId } from '../practices/implemented-readings';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Practice'>;

const FOCUS_OPTIONS: { id: string; label: string }[] = [
  { id: 'pair', label: 'Пара' },
  { id: 'crush', label: 'Симпатия' },
  { id: 'uncertain', label: 'Неопределённость' },
];

export function PracticeScreen({ route, navigation }: Props) {
  const readingId = route.params.readingId as ImplementedReadingId;
  const definition = getPracticeDefinition(readingId);

  const [values, setValues] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);
  const [headline, setHeadline] = useState<string | null>(null);

  const [cities, setCities] = useState<BirthCityOption[]>([]);
  const [cityModal, setCityModal] = useState(false);

  const needsCities = useMemo(
    () => definition?.fields.some((f) => f.kind === 'city') ?? false,
    [definition],
  );

  useEffect(() => {
    if (!needsCities) return;
    void (async () => {
      try {
        const data = await fetchBirthCities();
        setCities(data.cities);
        setValues((prev) => (prev.cityId ? prev : { ...prev, cityId: data.defaultCityId }));
      } catch {
        // cities optional until natal submit
      }
    })();
  }, [needsCities]);

  if (!definition) {
    return (
      <View style={styles.root}>
        <Text style={styles.error}>Практика не найдена</Text>
      </View>
    );
  }

  const setField = (key: string, text: string) => {
    setValues((prev) => ({ ...prev, [key]: text }));
  };

  const selectedCityName =
    cities.find((c) => c.id === values.cityId)?.name ?? values.cityId ?? '';

  const run = async () => {
    setError(null);
    setSaved(false);
    setSummary(null);
    setHeadline(null);
    setBusy(true);

    try {
      const ctxResponse = await buildReadingContext(readingId, values);
      const gen = await generateReading(readingId, ctxResponse.context, 'ru');
      const text = gen.text;

      const result = {
        version: 1,
        readingId,
        completedAt: new Date().toISOString(),
        summary: text,
        ...(ctxResponse.resultExtras ?? {}),
      };

      await savePractice(readingId, result);
      setHeadline(ctxResponse.headline ?? definition.title);
      setSummary(text);
      setSaved(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ошибка практики');
    } finally {
      setBusy(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.root}>
      <Text style={styles.title}>{definition.title}</Text>
      {definition.hint ? <Text style={styles.hint}>{definition.hint}</Text> : null}

      {definition.fields.map((field) => {
        if (field.kind === 'relationshipFocus') {
          return (
            <View key={field.key} style={styles.fieldBlock}>
              <Text style={styles.label}>{field.label}</Text>
              <View style={styles.chipRow}>
                {FOCUS_OPTIONS.map((opt) => (
                  <Pressable
                    key={opt.id}
                    style={[styles.chip, values.focus === opt.id && styles.chipActive]}
                    onPress={() => setField('focus', opt.id)}
                  >
                    <Text style={[styles.chipText, values.focus === opt.id && styles.chipTextActive]}>
                      {opt.label}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          );
        }

        if (field.kind === 'city') {
          return (
            <View key={field.key} style={styles.fieldBlock}>
              <Text style={styles.label}>{field.label}</Text>
              <Pressable style={styles.input} onPress={() => setCityModal(true)}>
                <Text style={styles.cityText}>{selectedCityName || 'Выберите город'}</Text>
              </Pressable>
            </View>
          );
        }

        return (
          <View key={field.key} style={styles.fieldBlock}>
            <Text style={styles.label}>{field.label}</Text>
            <TextInput
              style={[styles.input, field.multiline && styles.inputMulti]}
              placeholder={field.placeholder ?? (field.kind === 'birthDate' ? 'ГГГГ-ММ-ДД' : '')}
              placeholderTextColor="#8f7dad"
              value={values[field.key] ?? ''}
              onChangeText={(text) => setField(field.key, text)}
              multiline={Boolean(field.multiline)}
              editable={!busy}
            />
          </View>
        );
      })}

      <Pressable style={styles.button} onPress={() => void run()} disabled={busy}>
        {busy ? (
          <ActivityIndicator color="#1a1028" />
        ) : (
          <Text style={styles.buttonText}>{ui.runPractice}</Text>
        )}
      </Pressable>

      {headline ? <Text style={styles.headline}>{headline}</Text> : null}
      {summary ? <Text style={styles.summary}>{summary}</Text> : null}
      {saved ? <Text style={styles.saved}>{ui.saved}</Text> : null}
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Pressable style={styles.link} onPress={() => navigation.goBack()}>
        <Text style={styles.linkText}>{ui.back}</Text>
      </Pressable>

      <Modal visible={cityModal} animationType="slide">
        <View style={styles.modalRoot}>
          <Text style={styles.modalTitle}>Город рождения</Text>
          <FlatList
            data={cities}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Pressable
                style={styles.cityRow}
                onPress={() => {
                  setField('cityId', item.id);
                  setCityModal(false);
                }}
              >
                <Text style={styles.cityRowText}>{item.name}</Text>
              </Pressable>
            )}
          />
          <Pressable style={styles.link} onPress={() => setCityModal(false)}>
            <Text style={styles.linkText}>Закрыть</Text>
          </Pressable>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { padding: 20, backgroundColor: '#120a1c', flexGrow: 1 },
  title: { color: '#f5e6c8', fontSize: 22, fontWeight: '600', marginBottom: 8 },
  hint: { color: '#a894c9', marginBottom: 12, lineHeight: 20 },
  fieldBlock: { marginBottom: 12 },
  label: { color: '#c9b8e0', marginBottom: 6 },
  input: {
    backgroundColor: '#1e1230',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#efe2ff',
  },
  inputMulti: { minHeight: 80, textAlignVertical: 'top' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#1e1230',
  },
  chipActive: { backgroundColor: '#e8c547' },
  chipText: { color: '#c9b8e0', fontSize: 13 },
  chipTextActive: { color: '#1a1028', fontWeight: '600' },
  button: {
    backgroundColor: '#e8c547',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
  },
  buttonText: { color: '#1a1028', fontWeight: '600' },
  headline: { color: '#e8c547', fontSize: 18, marginBottom: 8 },
  summary: { color: '#efe2ff', lineHeight: 22, marginBottom: 12 },
  saved: { color: '#8fd49a' },
  error: { color: '#ff8a8a', marginTop: 8 },
  link: { marginTop: 16 },
  linkText: { color: '#a894c9' },
  cityText: { color: '#efe2ff' },
  modalRoot: { flex: 1, backgroundColor: '#120a1c', padding: 16, paddingTop: 48 },
  modalTitle: { color: '#f5e6c8', fontSize: 20, marginBottom: 12 },
  cityRow: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#2a1a40' },
  cityRowText: { color: '#efe2ff' },
});