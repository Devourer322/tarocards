import { Platform } from 'react-native';
import {
  endConnection,
  fetchProducts,
  finishTransaction,
  initConnection,
  isUserCancelledError,
  purchaseErrorListener,
  purchaseUpdatedListener,
  requestPurchase,
  type ProductSubscription,
  type Purchase,
} from 'react-native-iap';
import { verifyMobilePurchase } from '../../api/client';
import { MOBILE_STORE_PRODUCT_IDS } from './product-ids';

export type PurchaseVerifyResult = {
  user: Awaited<ReturnType<typeof verifyMobilePurchase>>['user'];
  plan: 'PLUS' | 'PRO';
};

export type StoreSubscriptionProduct = ProductSubscription;

let cachedSubscriptions: ProductSubscription[] = [];

function billingPlatform(): 'google' | 'apple' {
  return Platform.OS === 'ios' ? 'apple' : 'google';
}

function purchaseIdentifiers(purchase: Purchase): {
  transactionId: string;
  purchaseToken?: string;
} {
  const transactionId =
    purchase.transactionId?.trim() ||
    purchase.purchaseToken?.trim() ||
    purchase.id?.trim() ||
    '';

  return {
    transactionId,
    purchaseToken: purchase.purchaseToken ?? undefined,
  };
}

function offerTokenForProduct(product: ProductSubscription | undefined): string | undefined {
  if (!product) {
    return undefined;
  }
  const modern = product.subscriptionOffers?.[0]?.offerTokenAndroid;
  if (modern) {
    return modern;
  }
  return product.subscriptionOfferDetailsAndroid?.[0]?.offerToken;
}

export async function connectBillingStore(): Promise<void> {
  await initConnection();
}

export async function disconnectBillingStore(): Promise<void> {
  await endConnection();
}

export async function loadSubscriptionProducts(): Promise<ProductSubscription[]> {
  const products = await fetchProducts({
    skus: [...MOBILE_STORE_PRODUCT_IDS],
    type: 'subs',
  });
  cachedSubscriptions = products.filter(
    (p): p is ProductSubscription => p.type === 'subs',
  );
  return cachedSubscriptions;
}

export function subscribeToPurchases(
  onSuccess: (result: PurchaseVerifyResult) => void,
  onError: (message: string) => void,
): () => void {
  const subOk = purchaseUpdatedListener(async (purchase) => {
    try {
      const productId = purchase.productId;
      const { transactionId, purchaseToken } = purchaseIdentifiers(purchase);

      if (!productId || !transactionId) {
        onError('Не удалось прочитать данные покупки');
        return;
      }

      const verified = await verifyMobilePurchase({
        platform: billingPlatform(),
        productId,
        transactionId,
        purchaseToken,
      });

      await finishTransaction({ purchase, isConsumable: false });
      onSuccess({ user: verified.user, plan: verified.plan });
    } catch (e) {
      onError(e instanceof Error ? e.message : 'Ошибка верификации покупки');
    }
  });

  const subErr = purchaseErrorListener((error) => {
    if (isUserCancelledError(error)) {
      return;
    }
    onError(error.message || 'Ошибка покупки');
  });

  return () => {
    subOk.remove();
    subErr.remove();
  };
}

export async function requestStoreSubscription(productId: string): Promise<void> {
  const product = cachedSubscriptions.find((p) => p.id === productId);
  const offerToken = offerTokenForProduct(product);

  if (Platform.OS === 'android') {
    await requestPurchase({
      type: 'subs',
      request: {
        google: {
          skus: [productId],
          subscriptionOffers: offerToken
            ? [{ sku: productId, offerToken }]
            : undefined,
        },
      },
    });
    return;
  }

  await requestPurchase({
    type: 'subs',
    request: {
      apple: { sku: productId },
    },
  });
}