import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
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
  ApiError,
  buildReadingContext,
  generateReading,
  savePractice,
  fetchBirthCities,
  fetchReadingAccess,
  type BirthCityOption,
  type ReadingAccessUi,
} from '../api/client';
import { ui } from '../i18n/strings';
import { getPracticeDefinition } from '../practices/practice-catalog';
import type { ImplementedReadingId } from '../practices/implemented-readings';
import type { RootStackParamList } from '../navigation/types';
import { ReadingResultPanel } from '../components/reading/ReadingResultPanel';
import { ReadingCeremonyModal } from '../components/reading/ReadingCeremonyModal';
import {
  PREPARATION_MIN_MS,
  PREPARATION_STAGE_MS,
  SPIN_PHASE_MS,
} from '../lib/reading/ceremony-copy';
import { getDailyNumber } from '../lib/numerology/daily-number';
import { useTypewriter } from '../hooks/useTypewriter';
import { PracticeAccessBadge } from '../components/reading/PracticeAccessBadge';
import { PremiumUpsellModal } from '../components/subscription/PremiumUpsellModal';
import { useAuth } from '../auth/AuthContext';
import { isPracticePremiumLocked } from '../lib/reading/isPremiumLocked';
import { canSubmitPractice, preparePracticeInput } from '../lib/reading/prepare-practice-input';

type Props = NativeStackScreenProps<RootStackParamList, 'Practice'>;

const FOCUS_OPTIONS: { id: string; label: string }[] = [
  { id: 'pair', label: 'Пара' },
  { id: 'crush', label: 'Симпатия' },
  { id: 'uncertain', label: 'Неопределённость' },
];

const RUNE_SPIN_SYMBOLS = [
  'ᚠ', 'ᚢ', 'ᚦ', 'ᚨ', 'ᚱ', 'ᚲ', 'ᚷ', 'ᚹ', 'ᚺ', 'ᛁ', 'ᛃ', 'ᛇ', 'ᛈ', 'ᛉ', 'ᛊ', 'ᛏ', 'ᛒ', 'ᛖ', 'ᛗ',
] as const;

const NUM_SPIN = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function lockRuneSymbol(extras: Record<string, unknown> | null): string {
  if (!extras) {
    return 'ᚠ';
  }
  const single = extras.rune;
  if (single && typeof single === 'object') {
    const symbol = (single as { symbol?: string }).symbol;
    if (symbol) {
      return symbol;
    }
  }
  const runes = extras.runes;
  if (Array.isArray(runes) && runes[0] && typeof runes[0] === 'object') {
    const symbol = (runes[0] as { symbol?: string }).symbol;
    if (symbol) {
      return symbol;
    }
  }
  return 'ᚠ';
}

function lockNumerologyDisplay(
  readingId: ImplementedReadingId,
  headline: string | null,
): string {
  if (readingId === 'num-daily') {
    return String(getDailyNumber().number);
  }
  const match = headline?.match(/\b([1-9])\b/);
  if (match?.[1]) {
    return match[1];
  }
  return String(NUM_SPIN[Math.floor(Math.random() * NUM_SPIN.length)]);
}

function defaultFocal(category: string): string {
  if (category === 'astrology') {
    return '☽';
  }
  if (category === 'numerology') {
    return '∞';
  }
  if (category === 'runes') {
    return '✦';
  }
  return '✦';
}

export function PracticeScreen({ route, navigation }: Props) {
  const readingId = route.params.readingId as ImplementedReadingId;
  const definition = getPracticeDefinition(readingId);

  const [values, setValues] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [saveWarning, setSaveWarning] = useState<string | null>(null);
  const [accessUi, setAccessUi] = useState<ReadingAccessUi | null>(null);
  const [premiumUpsell, setPremiumUpsell] = useState(false);
  const { user, loading: authLoading } = useAuth();
  const [summary, setSummary] = useState<string | null>(null);
  const [headline, setHeadline] = useState<string | null>(null);
  const [resultExtras, setResultExtras] = useState<Record<string, unknown> | null>(null);
  const [showTyping, setShowTyping] = useState(false);

  const [ceremonyOpen, setCeremonyOpen] = useState(false);
  const [ceremonyPhase, setCeremonyPhase] = useState<'prepare' | 'spin' | 'lock'>('prepare');
  const [prepStage, setPrepStage] = useState(0);
  const [waitingForApi, setWaitingForApi] = useState(false);
  const [focalValue, setFocalValue] = useState('∞');

  const runGeneration = useRef(0);

  const [cities, setCities] = useState<BirthCityOption[]>([]);
  const [cityModal, setCityModal] = useState(false);

  const displayedSummary = useTypewriter(summary ?? '', showTyping, 20);

  const needsCities = useMemo(
    () => definition?.fields.some((f) => f.kind === 'city') ?? false,
    [definition],
  );

  useEffect(() => {
    void (async () => {
      try {
        const map = await fetchReadingAccess();
        setAccessUi(map[readingId] ?? null);
      } catch {
        setAccessUi(null);
      }
    })();
  }, [readingId]);

  useEffect(() => {
    if (authLoading) {
      return;
    }
    if (isPracticePremiumLocked(readingId, user, accessUi ?? undefined)) {
      setPremiumUpsell(true);
    }
  }, [authLoading, user, readingId, accessUi]);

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

  useEffect(() => {
    setValues({});
    setError(null);
    setSaved(false);
    setSaveWarning(null);
    setSummary(null);
    setHeadline(null);
    setResultExtras(null);
    setShowTyping(false);
    runGeneration.current += 1;
  }, [readingId]);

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

  const usesSpin =
    definition.category === 'numerology' || definition.category === 'runes';

  const run = async () => {
    const generation = runGeneration.current + 1;
    runGeneration.current = generation;

    setError(null);
    setSaveWarning(null);
    setSaved(false);
    setSummary(null);
    setHeadline(null);
    setResultExtras(null);
    setShowTyping(false);

    let gate = accessUi;
    if (!gate) {
      try {
        const map = await fetchReadingAccess();
        gate = map[readingId] ?? null;
        setAccessUi(gate);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Не удалось проверить доступ');
        return;
      }
    }

    if (isPracticePremiumLocked(readingId, user, gate ?? undefined)) {
      setPremiumUpsell(true);
      return;
    }

    if (gate && !gate.canStart) {
      setError(gate.blockMessage ?? ui.needSubscription);
      return;
    }

    const prepared = preparePracticeInput(definition, values);
    if (!prepared.ok) {
      setError(prepared.message);
      return;
    }

    setBusy(true);
    setCeremonyOpen(true);
    setCeremonyPhase('prepare');
    setPrepStage(0);
    setWaitingForApi(true);
    setFocalValue(defaultFocal(definition.category));

    let spinIndex = 0;

    const stageTimer = setInterval(() => {
      setPrepStage((s) => s + 1);
    }, PREPARATION_STAGE_MS);

    const spinDelayTimer = setTimeout(() => {
      if (generation !== runGeneration.current) {
        return;
      }
      if (usesSpin) {
        setCeremonyPhase('spin');
      }
    }, 2000);

    let spinTimer: ReturnType<typeof setInterval> | undefined;
    if (usesSpin) {
      spinTimer = setInterval(() => {
        spinIndex += 1;
        if (definition.category === 'numerology') {
          setFocalValue(String(NUM_SPIN[spinIndex % NUM_SPIN.length]));
        } else {
          setFocalValue(RUNE_SPIN_SYMBOLS[spinIndex % RUNE_SPIN_SYMBOLS.length] ?? '✦');
        }
      }, 95);
    }

    const cleanupTimers = () => {
      clearInterval(stageTimer);
      clearTimeout(spinDelayTimer);
      if (spinTimer) {
        clearInterval(spinTimer);
      }
    };

    type ApiSuccess = {
      headline: string;
      summary: string;
      resultExtras: Record<string, unknown> | null;
      savePayload: Record<string, unknown>;
    };

    let apiResult: ApiSuccess | null = null;
    let apiError: string | null = null;

    const apiPromise = (async () => {
      try {
        const ctxResponse = await buildReadingContext(readingId, prepared.input);
        const gen = await generateReading(readingId, ctxResponse.context, 'ru');
        const savePayload = {
          version: 1,
          readingId,
          completedAt: new Date().toISOString(),
          summary: gen.text,
          ...(ctxResponse.resultExtras ?? {}),
        };
        apiResult = {
          headline: ctxResponse.headline ?? definition.title,
          summary: gen.text,
          resultExtras: ctxResponse.resultExtras ?? null,
          savePayload,
        };
      } catch (e) {
        if (e instanceof ApiError && e.message === 'Invalid reading or input') {
          apiError =
            'Не хватает данных для расклада. Проверьте все поля формы (для «Да/нет» — вопрос от 5 символов).';
        } else {
          apiError = e instanceof Error ? e.message : 'Ошибка практики';
        }
      } finally {
        setWaitingForApi(false);
      }
    })();

    await Promise.all([sleep(PREPARATION_MIN_MS), apiPromise]);

    if (generation !== runGeneration.current) {
      cleanupTimers();
      return;
    }

    if (apiError || !apiResult) {
      cleanupTimers();
      setCeremonyOpen(false);
      setBusy(false);
      setError(apiError ?? 'Ошибка практики');
      return;
    }

    const result = apiResult;

    if (usesSpin) {
      if (spinTimer) {
        clearInterval(spinTimer);
        spinTimer = undefined;
      }
      setCeremonyPhase('spin');
      if (definition.category === 'numerology') {
        setFocalValue(lockNumerologyDisplay(readingId, result.headline));
      } else {
        setFocalValue(lockRuneSymbol(result.resultExtras));
      }
      await sleep(SPIN_PHASE_MS);
      setCeremonyPhase('lock');
      await sleep(500);
    } else {
      setCeremonyPhase('lock');
      await sleep(550);
    }

    cleanupTimers();

    if (generation !== runGeneration.current) {
      return;
    }

    setCeremonyOpen(false);
    setHeadline(result.headline);
    setResultExtras(result.resultExtras);
    setSummary(result.summary);
    setShowTyping(true);
    setBusy(false);

    try {
      await savePractice(readingId, result.savePayload);
      setSaved(true);
      try {
        const map = await fetchReadingAccess();
        setAccessUi(map[readingId] ?? null);
      } catch {
        // ignore refresh
      }
    } catch (e) {
      if (e instanceof ApiError && e.status === 403) {
        setSaveWarning(ui.saveLimitExceeded);
      } else {
        setSaveWarning(ui.saveFailed);
      }
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.root}>
      <View style={styles.titleBlock}>
        <Text style={styles.title}>{definition.title}</Text>
        {definition.hint ? <Text style={styles.hint}>{definition.hint}</Text> : null}
        <PracticeAccessBadge
          accessUi={accessUi ?? undefined}
          variant="inline"
          premiumLocked={isPracticePremiumLocked(readingId, user, accessUi ?? undefined)}
        />
      </View>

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

      <Pressable
        style={[
          styles.button,
          (busy || !canSubmitPractice(definition, values)) && styles.buttonBusy,
        ]}
        onPress={() => void run()}
        disabled={busy || !canSubmitPractice(definition, values)}
      >
        <Text style={styles.buttonText}>{busy ? 'Смотрим знаки…' : ui.runPractice}</Text>
      </Pressable>

      {headline ? <Text style={styles.headline}>{headline}</Text> : null}
      <ReadingResultPanel extras={resultExtras} />
      {showTyping && displayedSummary ? (
        <Text style={styles.summary}>{displayedSummary}</Text>
      ) : null}
      {saved && showTyping && summary && displayedSummary === summary ? (
        <Text style={styles.saved}>{ui.saved}</Text>
      ) : null}
      {saveWarning ? <Text style={styles.saveWarning}>{saveWarning}</Text> : null}
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Pressable style={styles.link} onPress={() => navigation.goBack()}>
        <Text style={styles.linkText}>{ui.back}</Text>
      </Pressable>

      <ReadingCeremonyModal
        visible={ceremonyOpen}
        category={definition.category}
        ceremonyPhase={ceremonyPhase}
        prepStage={prepStage}
        waitingForApi={waitingForApi}
        focalValue={focalValue}
        title={definition.title}
      />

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

      <PremiumUpsellModal
        visible={premiumUpsell}
        practiceTitle={definition.title}
        onClose={() => {
          setPremiumUpsell(false);
          if (navigation.canGoBack()) {
            navigation.goBack();
          }
        }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { padding: 20, backgroundColor: '#120a1c', flexGrow: 1 },
  titleBlock: {
    position: 'relative',
    marginBottom: 8,
    paddingTop: 4,
    paddingRight: 4,
  },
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
  buttonBusy: {
    opacity: 0.75,
  },
  buttonText: { color: '#1a1028', fontWeight: '600' },
  headline: { color: '#e8c547', fontSize: 18, marginBottom: 8 },
  summary: { color: '#efe2ff', lineHeight: 22, marginBottom: 12 },
  saved: { color: '#8fd49a' },
  saveWarning: { color: '#e8c547', marginTop: 8, lineHeight: 20 },
  error: { color: '#ff8a8a', marginTop: 8 },
  link: { marginTop: 16 },
  linkText: { color: '#a894c9' },
  cityText: { color: '#efe2ff' },
  modalRoot: { flex: 1, backgroundColor: '#120a1c', padding: 16, paddingTop: 48 },
  modalTitle: { color: '#f5e6c8', fontSize: 20, marginBottom: 12 },
  cityRow: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#2a1a40' },
  cityRowText: { color: '#efe2ff' },
});