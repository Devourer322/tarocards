import type { SubscriptionPlan } from "@/lib/readings/access-tier";
import { findMobileStoreProduct } from "@/lib/billing/mobile-store-catalog";

export type MobileBillingPlatform = "google" | "apple";

export type VerifyStorePurchaseInput = {
  platform: MobileBillingPlatform;
  productId: string;
  transactionId: string;
  purchaseToken?: string | null;
};

export type VerifyStorePurchaseResult = {
  plan: Exclude<SubscriptionPlan, "FREE">;
  expiresAt: Date | null;
  verification: "store" | "dev";
};

export class MobileBillingConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MobileBillingConfigError";
  }
}

export class MobileBillingVerificationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MobileBillingVerificationError";
  }
}

function isDevVerifyEnabled(): boolean {
  return (
    process.env.NODE_ENV === "development" &&
    process.env.MOBILE_IAP_DEV_VERIFY === "true"
  );
}

function hasGooglePlayCredentials(): boolean {
  const json = process.env.GOOGLE_PLAY_SERVICE_ACCOUNT_JSON?.trim();
  const pkg = process.env.GOOGLE_PLAY_PACKAGE_NAME?.trim();
  return Boolean(json && pkg);
}

function hasAppleCredentials(): boolean {
  return Boolean(
    process.env.APPLE_ISSUER_ID?.trim() &&
      process.env.APPLE_KEY_ID?.trim() &&
      process.env.APPLE_PRIVATE_KEY?.trim() &&
      process.env.APPLE_BUNDLE_ID?.trim(),
  );
}

async function verifyGooglePlayPurchase(
  input: VerifyStorePurchaseInput,
): Promise<{ expiresAt: Date | null }> {
  if (!hasGooglePlayCredentials()) {
    throw new MobileBillingConfigError("Google Play verification is not configured");
  }

  const packageName = process.env.GOOGLE_PLAY_PACKAGE_NAME!.trim();
  const { getGooglePlayAccessToken } = await import("@/lib/billing/google-play-auth");
  const accessToken = await getGooglePlayAccessToken();

  const subscriptionId = input.productId;
  const token = input.purchaseToken?.trim();

  if (!token) {
    throw new MobileBillingVerificationError("purchaseToken is required for Google Play");
  }

  const url = `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${encodeURIComponent(packageName)}/purchases/subscriptions/${encodeURIComponent(subscriptionId)}/tokens/${encodeURIComponent(token)}`;

  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!response.ok) {
    throw new MobileBillingVerificationError(`Google Play API ${response.status}`);
  }

  const data = (await response.json()) as {
    expiryTimeMillis?: string;
    paymentState?: number;
  };

  const expiryMs = data.expiryTimeMillis ? Number(data.expiryTimeMillis) : NaN;
  const expiresAt = Number.isFinite(expiryMs) ? new Date(expiryMs) : null;

  if (expiresAt && expiresAt.getTime() <= Date.now()) {
    throw new MobileBillingVerificationError("Subscription expired");
  }

  if (typeof data.paymentState === "number" && data.paymentState === 0) {
    throw new MobileBillingVerificationError("Subscription payment pending");
  }

  return { expiresAt };
}

async function verifyApplePurchase(
  input: VerifyStorePurchaseInput,
): Promise<{ expiresAt: Date | null }> {
  if (!hasAppleCredentials()) {
    throw new MobileBillingConfigError("Apple App Store verification is not configured");
  }

  const { getAppleStoreJwt } = await import("@/lib/billing/apple-store-auth");
  const jwt = getAppleStoreJwt();
  const transactionId = encodeURIComponent(input.transactionId);
  const isSandbox = process.env.APPLE_IAP_SANDBOX === "true";
  const base = isSandbox
    ? "https://api.storekit-sandbox.itunes.apple.com"
    : "https://api.storekit.itunes.apple.com";

  const response = await fetch(`${base}/inApps/v1/transactions/${transactionId}`, {
    headers: { Authorization: `Bearer ${jwt}` },
  });

  if (!response.ok) {
    throw new MobileBillingVerificationError(`App Store API ${response.status}`);
  }

  const body = (await response.json()) as { signedTransactionInfo?: string };

  if (!body.signedTransactionInfo) {
    throw new MobileBillingVerificationError("Missing signedTransactionInfo");
  }

  const { decodeAppleJwsPayload } = await import("@/lib/billing/apple-jws-decode");
  const payload = decodeAppleJwsPayload(body.signedTransactionInfo);

  const bundleId = process.env.APPLE_BUNDLE_ID!.trim();
  if (payload.bundleId !== bundleId) {
    throw new MobileBillingVerificationError("Bundle ID mismatch");
  }

  if (payload.productId !== input.productId) {
    throw new MobileBillingVerificationError("Product ID mismatch");
  }

  let expiresAt: Date | null = null;
  if (payload.expiresDate) {
    const ms = Number(payload.expiresDate);
    if (Number.isFinite(ms)) {
      expiresAt = new Date(ms);
      if (expiresAt.getTime() <= Date.now()) {
        throw new MobileBillingVerificationError("Subscription expired");
      }
    }
  }

  return { expiresAt };
}

function verifyDevPurchase(input: VerifyStorePurchaseInput): VerifyStorePurchaseResult {
  const def = findMobileStoreProduct(input.productId);
  if (!def) {
    throw new MobileBillingVerificationError("Unknown productId");
  }

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 30);

  return { plan: def.plan, expiresAt, verification: "dev" };
}

export async function verifyStorePurchase(
  input: VerifyStorePurchaseInput,
): Promise<VerifyStorePurchaseResult> {
  const def = findMobileStoreProduct(input.productId);
  if (!def) {
    throw new MobileBillingVerificationError("Unknown productId");
  }

  if (!input.transactionId.trim()) {
    throw new MobileBillingVerificationError("transactionId is required");
  }

  try {
    if (input.platform === "google") {
      const { expiresAt } = await verifyGooglePlayPurchase(input);
      return { plan: def.plan, expiresAt, verification: "store" };
    }

    const { expiresAt } = await verifyApplePurchase(input);
    return { plan: def.plan, expiresAt, verification: "store" };
  } catch (e) {
    if (isDevVerifyEnabled()) {
      if (
        e instanceof MobileBillingConfigError ||
        e instanceof MobileBillingVerificationError
      ) {
        return verifyDevPurchase(input);
      }
    }

    throw e;
  }
}