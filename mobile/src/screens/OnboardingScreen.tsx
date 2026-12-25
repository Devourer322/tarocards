import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  BackHandler,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { resolveBottomInset, resolveTopInset } from '../lib/ui/safe-area';
import { useAuth } from '../auth/AuthContext';
import {
  buildReadingContext,
  generateReading,
  savePractice,
  updateProfile,
} from '../api/client';
import { getElementLabel, getZodiacSign } from '../lib/astrology/zodiac';
import {
  BIRTH_TIME_BUCKETS,
  DEFAULT_BIRTH_TIME_BUCKET_ID,
} from '../lib/onboarding/birth-time-buckets';
import {
  composeBirthDateInput,
  getBirthDatePartsError,
  splitBirthDateInput,
  type BirthDateParts,
} from '../lib/onboarding/birth-date-parts';
import {
  isGuestPlaceholderName,
  isoBirthDateToInput,
  resolveOnboardingStep,
} from '../lib/onboarding/needs-onboarding';
import { BirthDateFields } from '../components/onboarding/BirthDateFields';
import { getDestinyNumber, parseBirthDateInput } from '../lib/numerology/destiny-number';
import { pickUniqueTarotCardIds } from '../lib/tarot/pick-card-ids';
import { TAROT_CARD_BACK_SOURCE } from '../lib/tarot/tarotImageSources.generated';
import { TarotCardImage } from '../components/reading/TarotCardImage';
import { ReadingCeremonyModal } from '../components/reading/ReadingCeremonyModal';
import {
  PREPARATION_MIN_MS,
  PREPARATION_STAGE_MS,
} from '../lib/reading/ceremony-copy';
import { useTypewriter } from '../hooks/useTypewriter';

type Step = 'birth' | 'name' | 'profile' | 'card';

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function staticMeaningFromExtras(extras: Record<string, unknown> | undefined): string {
  const cards = extras?.cards;
  if (!Array.isArray(cards) || cards.length === 0) {
    return '';
  }
  const first = cards[0];
  if (!first || typeof first !== 'object') {
    return '';
  }
  const meaning = (first as { meaning?: unknown }).meaning;
  return typeof meaning === 'string' ? meaning : '';
}

export function OnboardingScreen() {
  const { user, refreshUser, applyUser } = useAuth();
  const insets = useSafeAreaInsets();

  const [step, setStep] = useState<Step>(() =>
    user ? resolveOnboardingStep(user) : 'birth',
  );
  const [birthParts, setBirthParts] = useState<BirthDateParts>({ day: '', month: '', year: '' });
  const [birthTimeBucket, setBirthTimeBucket] = useState<string>(DEFAULT_BIRTH_TIME_BUCKET_ID);
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [cardOptions, setCardOptions] = useState<string[]>([]);
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [cardName, setCardName] = useState<string | null>(null);
  const [cardMeaning, setCardMeaning] = useState<string | null>(null);
  const [ceremonyOpen, setCeremonyOpen] = useState(false);
  const [ceremonyPhase, setCeremonyPhase] = useState<'prepare' | 'spin' | 'lock'>('prepare');
  const [prepStage, setPrepStage] = useState(0);
  const [waitingForApi, setWaitingForApi] = useState(false);
  const [showTyping, setShowTyping] = useState(false);

  const displayedMeaning = useTypewriter(cardMeaning ?? '', showTyping, 22);

  useEffect(() => {
    if (!user) {
      return;
    }

    if (user.birthDate) {
      setBirthParts(splitBirthDateInput(isoBirthDateToInput(user.birthDate)));
    }
    if (user.birthTimeApprox) {
      const bucket = BIRTH_TIME_BUCKETS.find((b) => b.time === user.birthTimeApprox);
      if (bucket) {
        setBirthTimeBucket(bucket.id);
      }
    }
    if (!isGuestPlaceholderName(user.username)) {
      setName(user.username);
    }

    const resumed = resolveOnboardingStep(user);
    const stepRank: Record<Step, number> = { birth: 0, name: 1, profile: 2, card: 3 };
    setStep((prev) => (stepRank[resumed] > stepRank[prev] ? resumed : prev));
  }, [user]);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => true);
    return () => sub.remove();
  }, []);

  const birthDate = useMemo(() => composeBirthDateInput(birthParts), [birthParts]);
  const birthParsed = useMemo(() => parseBirthDateInput(birthDate), [birthDate]);
  const zodiac = useMemo(
    () => (birthParsed ? getZodiacSign(birthParsed) : null),
    [birthParsed],
  );
  const destiny = useMemo(
    () => (birthParsed ? getDestinyNumber(birthParsed) : null),
    [birthParsed],
  );

  const stepIndex = step === 'birth' ? 1 : step === 'name' ? 2 : step === 'profile' ? 3 : 4;

  const showStickyFooter = step === 'birth' || step === 'name' || step === 'profile';
  const topInset = resolveTopInset(insets);
  const bottomInset = resolveBottomInset(insets);
  const scrollBottomPad = bottomInset + 16;

  const goBirthNext = async () => {
    Keyboard.dismiss();
    setError(null);
    const bucket = BIRTH_TIME_BUCKETS.find((b) => b.id === birthTimeBucket);
    const dateError = getBirthDatePartsError(birthParts);

    if (dateError || !bucket) {
      setError(dateError ?? 'Выберите примерное время рождения');
      return;
    }

    const birthDateIso = composeBirthDateInput(birthParts);

    setBusy(true);
    try {
      const updated = await updateProfile({
        birthDate: birthDateIso,
        birthTimeApprox: bucket.time,
      });
      applyUser(updated);
      setStep('name');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Не удалось сохранить');
    } finally {
      setBusy(false);
    }
  };

  const goNameNext = async () => {
    setError(null);
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setError('Введите имя (минимум 2 символа)');
      return;
    }

    setBusy(true);
    try {
      const updated = await updateProfile({ username: trimmed });
      applyUser(updated);
      setStep('profile');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Не удалось сохранить');
    } finally {
      setBusy(false);
    }
  };

  const goProfileNext = () => {
    setCardOptions(pickUniqueTarotCardIds(3));
    setStep('card');
  };

  const finishWithCard = useCallback(
    async (cardId: string) => {
      setError(null);
      setSelectedCardId(cardId);
      setCeremonyOpen(true);
      setCeremonyPhase('prepare');
      setPrepStage(0);
      setWaitingForApi(true);
      setCardName(null);
      setCardMeaning(null);
      setShowTyping(false);

      const stageTimer = setInterval(() => {
        setPrepStage((s) => s + 1);
      }, PREPARATION_STAGE_MS);

      let ctxError: string | null = null;
      let headline = 'Карта дня';
      let summary = '';
      let staticMeaning = '';
      let savePayload: Record<string, unknown> = {};

      const apiPromise = (async () => {
        try {
          const ctxResponse = await buildReadingContext('tarot-daily', { cardId });
          headline = ctxResponse.headline ?? headline;
          staticMeaning = staticMeaningFromExtras(ctxResponse.resultExtras);
          summary = staticMeaning;

          try {
            const gen = await generateReading('tarot-daily', ctxResponse.context, 'ru');
            if (gen.text.trim().length > 0) {
              summary = gen.text;
            }
          } catch {
            if (!summary.trim()) {
              summary = 'Карта открыла послание. Полный текст подтянется, когда сеть снова будет стабильна.';
            }
          }

          savePayload = {
            version: 1,
            readingId: 'tarot-daily',
            completedAt: new Date().toISOString(),
            summary,
            ...(ctxResponse.resultExtras ?? {}),
          };

          try {
            await savePractice('tarot-daily', savePayload);
          } catch {
            // История — желательно, но не блокируем показ карты.
          }
        } catch (e) {
          ctxError = e instanceof Error ? e.message : 'Не удалось открыть карту';
        } finally {
          setWaitingForApi(false);
        }
      })();

      await Promise.all([sleep(PREPARATION_MIN_MS), apiPromise]);
      clearInterval(stageTimer);

      if (ctxError || !summary.trim()) {
        setCeremonyOpen(false);
        setError(ctxError ?? 'Не удалось загрузить карту');
        setSelectedCardId(null);
        return;
      }

      setCeremonyPhase('lock');
      setCardName(headline);
      await sleep(550);

      setCeremonyOpen(false);
      setCardMeaning(summary);
      setShowTyping(true);
    },
    [],
  );

  const enterApp = async () => {
    setBusy(true);
    setError(null);
    try {
      await updateProfile({ completeOnboarding: true });
      await refreshUser();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Не удалось завершить онбординг');
    } finally {
      setBusy(false);
    }
  };

  const screenStyle = [styles.safeRoot, { paddingTop: topInset }];

  if (!user) {
    return (
      <View style={[...screenStyle, { paddingBottom: bottomInset }]}>
        <View style={styles.center}>
          <ActivityIndicator color="#e8c547" />
        </View>
      </View>
    );
  }

  return (
    <View style={screenStyle}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={topInset}
      >
        <Text style={styles.kicker}>Добро пожаловать в Аркану</Text>
        <Text style={styles.stepLabel}>Шаг {stepIndex} из 4</Text>

        <ScrollView
          style={styles.flex}
          contentContainerStyle={[
            styles.scroll,
            { paddingBottom: showStickyFooter ? 12 : scrollBottomPad + 24 },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
        {step === 'birth' ? (
          <>
            <Text style={styles.title}>Когда вы родились?</Text>
            <Text style={styles.hint}>Дата и примерное время помогут настроить практики под вас.</Text>
            <Text style={styles.fieldLabel}>Дата рождения</Text>
            <BirthDateFields value={birthParts} onChange={setBirthParts} />
            <Text style={styles.fieldLabel}>Примерное время</Text>
            <View style={styles.chips}>
              {BIRTH_TIME_BUCKETS.map((bucket) => {
                const active = birthTimeBucket === bucket.id;
                return (
                  <Pressable
                    key={bucket.id}
                    style={[styles.chip, active && styles.chipActive]}
                    onPress={() => setBirthTimeBucket(bucket.id)}
                  >
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>{bucket.label}</Text>
                  </Pressable>
                );
              })}
            </View>
          </>
        ) : null}

        {step === 'name' ? (
          <>
            <Text style={styles.title}>Как к вам обращаться?</Text>
            <Text style={styles.hint}>Имя появится в профиле и в посланиях практик.</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Ваше имя"
              placeholderTextColor="#6d5a88"
            />
          </>
        ) : null}

        {step === 'profile' && zodiac && destiny ? (
          <>
            <Text style={styles.title}>{name.trim() || user.username}, ваш космический профиль</Text>
            <View style={styles.profileCard}>
              <Text style={styles.signSymbol}>{zodiac.symbol}</Text>
              <Text style={styles.profileLine}>
                Солнечный знак: <Text style={styles.profileAccent}>{zodiac.name}</Text>
              </Text>
              <Text style={styles.profileMeta}>
                Стихия {getElementLabel(zodiac.element)} · {zodiac.dateRange}
              </Text>
              <View style={styles.divider} />
              <Text style={styles.profileLine}>
                Число судьбы: <Text style={styles.profileAccent}>{destiny.number}</Text>
              </Text>
              <Text style={styles.profileMeta}>{destiny.title}</Text>
              <Text style={styles.profileMeta}>{destiny.accent}</Text>
              <Text style={styles.profileBody}>{destiny.meaning}</Text>
              {user.birthTimeApprox ? (
                <Text style={styles.profileFoot}>
                  Время рождения ({user.birthTimeApprox}) пригодится для натальной карты.
                </Text>
              ) : null}
            </View>
          </>
        ) : null}

        {step === 'card' ? (
          <>
            <Text style={styles.title}>Выберите карту дня</Text>
            <Text style={styles.hint}>Интуитивно тянитесь к одной из трёх карт.</Text>
            {selectedCardId && cardName ? (
              <View style={styles.revealBlock}>
                <TarotCardImage cardId={selectedCardId} cardName={cardName} size="medium" />
                <Text style={styles.cardTitle}>{cardName}</Text>
                <Text style={styles.meaning}>{displayedMeaning}</Text>
                <Pressable
                  style={[styles.primary, styles.enterApp, busy && styles.primaryDisabled]}
                  disabled={busy}
                  onPress={() => void enterApp()}
                >
                  {busy ? (
                    <ActivityIndicator color="#1a1028" />
                  ) : (
                    <Text style={styles.primaryText}>Войти в приложение</Text>
                  )}
                </Pressable>
              </View>
            ) : (
              <View style={styles.cardRow}>
                {cardOptions.map((cardId) => (
                  <Pressable
                    key={cardId}
                    style={styles.cardPick}
                    disabled={busy}
                    onPress={() => void finishWithCard(cardId)}
                  >
                    <Image source={TAROT_CARD_BACK_SOURCE} style={styles.cardBack} resizeMode="cover" />
                  </Pressable>
                ))}
              </View>
            )}
          </>
        ) : null}

        {error && step === 'card' ? <Text style={styles.footerError}>{error}</Text> : null}
        </ScrollView>

        {showStickyFooter ? (
          <View style={[styles.footer, { paddingBottom: bottomInset }]}>
            {error ? <Text style={styles.footerError}>{error}</Text> : null}
            {step === 'birth' ? (
              <Pressable
                style={[styles.primary, busy && styles.primaryDisabled]}
                disabled={busy}
                onPress={() => void goBirthNext()}
              >
                {busy ? (
                  <ActivityIndicator color="#1a1028" />
                ) : (
                  <Text style={styles.primaryText}>Далее</Text>
                )}
              </Pressable>
            ) : null}

            {step === 'name' ? (
              <Pressable
                style={[styles.primary, busy && styles.primaryDisabled]}
                disabled={busy}
                onPress={() => void goNameNext()}
              >
                {busy ? (
                  <ActivityIndicator color="#1a1028" />
                ) : (
                  <Text style={styles.primaryText}>Далее</Text>
                )}
              </Pressable>
            ) : null}

            {step === 'profile' ? (
              <Pressable style={styles.primary} onPress={goProfileNext}>
                <Text style={styles.primaryText}>К карте дня</Text>
              </Pressable>
            ) : null}
          </View>
        ) : null}
      </KeyboardAvoidingView>

      <ReadingCeremonyModal
        visible={ceremonyOpen}
        category="tarot"
        ceremonyPhase={ceremonyPhase}
        prepStage={prepStage}
        waitingForApi={waitingForApi}
        focalValue="✦"
        title="Карта дня"
        revealedTarotCardId={ceremonyPhase === 'lock' ? selectedCardId : null}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safeRoot: {
    flex: 1,
    backgroundColor: '#120a1c',
    paddingHorizontal: 20,
  },
  flex: { flex: 1 },
  footer: {
    paddingTop: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(58, 37, 88, 0.8)',
    backgroundColor: '#120a1c',
    zIndex: 2,
    elevation: 8,
  },
  footerError: {
    color: '#ff9a9a',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
    textAlign: 'center',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  kicker: {
    color: 'rgba(232, 197, 71, 0.7)',
    fontSize: 11,
    letterSpacing: 3,
    textTransform: 'uppercase',
  },
  stepLabel: { color: '#8f7dad', marginTop: 6, marginBottom: 16, fontSize: 13 },
  scroll: { paddingBottom: 16, flexGrow: 1 },
  title: { color: '#f5e6c8', fontSize: 22, fontWeight: '700', marginBottom: 8 },
  hint: { color: '#a894c9', lineHeight: 20, marginBottom: 20 },
  fieldLabel: { color: '#c9b8e0', marginBottom: 6, fontSize: 13 },
  input: {
    backgroundColor: '#1a1028',
    borderWidth: 1,
    borderColor: '#3a2558',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: '#f5e6c8',
    marginBottom: 16,
    fontSize: 16,
  },
  chips: { gap: 10 },
  chip: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#3a2558',
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: '#1a1028',
  },
  chipActive: { borderColor: '#e8c547', backgroundColor: '#2a1f3d' },
  chipText: { color: '#c9b8e0', fontSize: 14 },
  chipTextActive: { color: '#f5e6c8', fontWeight: '600' },
  profileCard: {
    backgroundColor: '#1a1028',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(232, 197, 71, 0.2)',
    padding: 18,
  },
  signSymbol: { fontSize: 42, color: '#e8c547', marginBottom: 8 },
  profileLine: { color: '#f5e6c8', fontSize: 17, marginBottom: 4 },
  profileAccent: { color: '#e8c547', fontWeight: '700' },
  profileMeta: { color: '#a894c9', marginBottom: 4 },
  profileBody: { color: '#c9b8e0', lineHeight: 22, marginTop: 10 },
  profileFoot: { color: '#8f7dad', fontSize: 12, marginTop: 14, lineHeight: 18 },
  divider: { height: 1, backgroundColor: '#3a2558', marginVertical: 14 },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginTop: 8,
  },
  cardPick: {
    flex: 1,
    aspectRatio: 2 / 3,
    maxWidth: 110,
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(232, 197, 71, 0.35)',
  },
  cardBack: { width: '100%', height: '100%' },
  revealBlock: {
    alignItems: 'center',
    marginTop: 8,
    width: '100%',
    maxWidth: 340,
    alignSelf: 'center',
  },
  cardTitle: {
    color: '#f5e6c8',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 12,
    textAlign: 'center',
  },
  meaning: {
    color: '#c9b8e0',
    lineHeight: 22,
    marginTop: 12,
    textAlign: 'center',
  },
  doneHint: { color: '#8f7dad', fontSize: 12, marginTop: 16, textAlign: 'center' },
  error: { color: '#ff8a8a', marginTop: 12, lineHeight: 20 },
  primary: {
    backgroundColor: '#e8c547',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    minHeight: 48,
    justifyContent: 'center',
  },
  primaryDisabled: { opacity: 0.7 },
  primaryText: { color: '#1a1028', fontWeight: '700', fontSize: 16 },
  enterApp: { alignSelf: 'stretch', width: '100%', marginTop: 20 },
});