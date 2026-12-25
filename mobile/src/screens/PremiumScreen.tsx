import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { Subscription } from 'react-native-iap';
import { useAuth } from '../auth/AuthContext';
import {
  fetchBillingCatalog,
  type MobileStoreProductDefinition,
} from '../api/client';
import {
  connectBillingStore,
  disconnectBillingStore,
  loadSubscriptionProducts,
  requestStoreSubscription,
  subscribeToPurchases,
} from '../lib/billing/iap';
import { premiumUi } from '../i18n/premium-strings';

type BillingPeriod = 'monthly' | 'yearly';

function priceLabel(sub: Subscription | undefined): string {
  if (!sub) {
    return '—';
  }
  return (
    sub.localizedPrice ??
    sub.subscriptionOfferDetails?.[0]?.pricingPhases?.pricingPhaseList?.[0]?.formattedPrice ??
    '—'
  );
}

export function PremiumScreen() {
  const { user, applyUser } = useAuth();
  const [period, setPeriod] = useState<BillingPeriod>('yearly');
  const [catalog, setCatalog] = useState<MobileStoreProductDefinition[]>([]);
  const [storeSubs, setStoreSubs] = useState<Subscription[]>([]);
  const [busySku, setBusySku] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshCatalog = useCallback(async () => {
    const data = await fetchBillingCatalog();
    setCatalog(data.products);
  }, []);

  useEffect(() => {
    let cancelled = false;
    let removeListeners: (() => void) | undefined;

    const boot = async () => {
      setLoading(true);
      setError(null);
      try {
        await connectBillingStore();
        await refreshCatalog();
        const subs = await loadSubscriptionProducts();
        if (!cancelled) {
          setStoreSubs(subs);
        }

        removeListeners = subscribeToPurchases(
          (result) => {
            applyUser(result.user);
            setBusySku(null);
            setError(null);
          },
          (message) => {
            setBusySku(null);
            setError(message);
          },
        );
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : premiumUi.loadError);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void boot();

    return () => {
      cancelled = true;
      removeListeners?.();
      void disconnectBillingStore();
    };
  }, [applyUser, refreshCatalog]);

  const subsById = useMemo(() => {
    const map = new Map<string, Subscription>();
    for (const sub of storeSubs) {
      map.set(sub.productId, sub);
    }
    return map;
  }, [storeSubs]);

  const plusProduct = catalog.find((p) => p.plan === 'PLUS' && p.period === period);
  const proProduct = catalog.find((p) => p.plan === 'PRO' && p.period === period);

  const onBuy = (productId: string) => {
    setError(null);
    setBusySku(productId);
    void requestStoreSubscription(productId).catch((e) => {
      setBusySku(null);
      setError(e instanceof Error ? e.message : premiumUi.purchaseError);
    });
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color="#e8c547" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Text style={styles.kicker}>{premiumUi.kicker}</Text>
      <Text style={styles.title}>{premiumUi.title}</Text>
      <Text style={styles.hint}>{premiumUi.hint}</Text>

      {user ? (
        <Text style={styles.current}>
          {premiumUi.currentPlan}: <Text style={styles.currentAccent}>{user.subscriptionPlan}</Text>
        </Text>
      ) : null}

      <View style={styles.toggleRow}>
        <Pressable
          style={[styles.toggle, period === 'monthly' && styles.toggleActive]}
          onPress={() => setPeriod('monthly')}
        >
          <Text style={[styles.toggleText, period === 'monthly' && styles.toggleTextActive]}>
            {premiumUi.monthly}
          </Text>
        </Pressable>
        <Pressable
          style={[styles.toggle, period === 'yearly' && styles.toggleActive]}
          onPress={() => setPeriod('yearly')}
        >
          <Text style={[styles.toggleText, period === 'yearly' && styles.toggleTextActive]}>
            {premiumUi.yearly}
          </Text>
        </Pressable>
      </View>

      <PlanCard
        name="Plus"
        description={plusProduct?.subtitleRu ?? premiumUi.plusHint}
        price={priceLabel(plusProduct ? subsById.get(plusProduct.productId) : undefined)}
        onPress={() => plusProduct && onBuy(plusProduct.productId)}
        busy={plusProduct ? busySku === plusProduct.productId : false}
        disabled={!plusProduct}
        highlight={false}
      />

      <PlanCard
        name="Pro"
        description={proProduct?.subtitleRu ?? premiumUi.proHint}
        price={priceLabel(proProduct ? subsById.get(proProduct.productId) : undefined)}
        onPress={() => proProduct && onBuy(proProduct.productId)}
        busy={proProduct ? busySku === proProduct.productId : false}
        disabled={!proProduct}
        highlight
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Text style={styles.legal}>{premiumUi.legal}</Text>
    </ScrollView>
  );
}

function PlanCard({
  name,
  description,
  price,
  onPress,
  busy,
  disabled,
  highlight,
}: {
  name: string;
  description: string;
  price: string;
  onPress: () => void;
  busy: boolean;
  disabled: boolean;
  highlight: boolean;
}) {
  return (
    <View style={[styles.card, highlight && styles.cardHighlight]}>
      {highlight ? <Text style={styles.badge}>{premiumUi.popular}</Text> : null}
      <Text style={styles.cardName}>{name}</Text>
      <Text style={styles.cardPrice}>{price}</Text>
      <Text style={styles.cardDesc}>{description}</Text>
      <Pressable
        style={[styles.buyBtn, disabled && styles.buyBtnDisabled]}
        disabled={disabled || busy}
        onPress={onPress}
      >
        {busy ? (
          <ActivityIndicator color="#1a1028" />
        ) : (
          <Text style={styles.buyBtnText}>{premiumUi.cta}</Text>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#120a1c' },
  content: { padding: 20, paddingBottom: 32 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#120a1c' },
  kicker: {
    color: 'rgba(232, 197, 71, 0.75)',
    fontSize: 11,
    letterSpacing: 3,
    textTransform: 'uppercase',
  },
  title: { color: '#f5e6c8', fontSize: 24, fontWeight: '700', marginTop: 8 },
  hint: { color: '#a894c9', lineHeight: 21, marginTop: 8, marginBottom: 12 },
  current: { color: '#c9b8e0', marginBottom: 16 },
  currentAccent: { color: '#e8c547', fontWeight: '700' },
  toggleRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  toggle: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#3a2558',
    alignItems: 'center',
  },
  toggleActive: { borderColor: '#e8c547', backgroundColor: '#2a1f3d' },
  toggleText: { color: '#a894c9', fontWeight: '600' },
  toggleTextActive: { color: '#f5e6c8' },
  card: {
    backgroundColor: '#1a1028',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#3a2558',
    padding: 18,
    marginBottom: 14,
  },
  cardHighlight: { borderColor: 'rgba(232, 197, 71, 0.45)' },
  badge: {
    alignSelf: 'flex-start',
    color: '#1a1028',
    backgroundColor: '#e8c547',
    fontSize: 11,
    fontWeight: '700',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 8,
    overflow: 'hidden',
  },
  cardName: { color: '#f5e6c8', fontSize: 20, fontWeight: '700' },
  cardPrice: { color: '#e8c547', fontSize: 22, fontWeight: '700', marginTop: 6 },
  cardDesc: { color: '#c9b8e0', lineHeight: 20, marginTop: 10, marginBottom: 16 },
  buyBtn: {
    backgroundColor: '#e8c547',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    minHeight: 44,
    justifyContent: 'center',
  },
  buyBtnDisabled: { opacity: 0.5 },
  buyBtnText: { color: '#1a1028', fontWeight: '700', fontSize: 16 },
  error: { color: '#ff9a9a', marginTop: 8, lineHeight: 20, textAlign: 'center' },
  legal: { color: '#8f7dad', fontSize: 12, lineHeight: 18, marginTop: 16, textAlign: 'center' },
});