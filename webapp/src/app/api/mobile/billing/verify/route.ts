import { NextResponse } from "next/server";
import { getSessionUserFromRequest } from "@/lib/auth/session";
import { isMobileAuthEnabled } from "@/lib/auth/is-mobile-auth-enabled";
import {
  MobileBillingConfigError,
  MobileBillingVerificationError,
  verifyStorePurchase,
  type MobileBillingPlatform,
} from "@/lib/billing/verify-store-purchase";
import {
  MobilePurchaseReplayError,
  recordMobileStorePurchaseAndGrantPlan,
} from "@/lib/db/mobile-store-purchases";
import { MobileStorePlatform } from "@prisma/client";

type VerifyBody = {
  platform?: string;
  productId?: string;
  transactionId?: string;
  purchaseToken?: string;
};

function toStorePlatform(platform: string): MobileBillingPlatform | null {
  if (platform === "google" || platform === "android") {
    return "google";
  }
  if (platform === "apple" || platform === "ios") {
    return "apple";
  }
  return null;
}

function toPrismaPlatform(platform: MobileBillingPlatform): MobileStorePlatform {
  return platform === "google" ? MobileStorePlatform.GOOGLE : MobileStorePlatform.APPLE;
}

export async function POST(request: Request) {
  if (!isMobileAuthEnabled()) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const sessionUser = await getSessionUserFromRequest(request);

  if (!sessionUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: VerifyBody;

  try {
    body = (await request.json()) as VerifyBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const platform = typeof body.platform === "string" ? toStorePlatform(body.platform) : null;

  if (!platform || !body.productId || !body.transactionId) {
    return NextResponse.json(
      { error: "platform, productId and transactionId are required" },
      { status: 400 },
    );
  }

  try {
    const verified = await verifyStorePurchase({
      platform,
      productId: body.productId,
      transactionId: body.transactionId,
      purchaseToken: body.purchaseToken,
    });

    const user = await recordMobileStorePurchaseAndGrantPlan({
      userId: sessionUser.id,
      platform: toPrismaPlatform(platform),
      productId: body.productId,
      transactionId: body.transactionId,
      purchaseToken: body.purchaseToken ?? null,
      planGranted: verified.plan,
      expiresAt: verified.expiresAt,
    });

    return NextResponse.json({
      user,
      verification: verified.verification,
      plan: verified.plan,
      expiresAt: verified.expiresAt?.toISOString() ?? null,
    });
  } catch (e) {
    if (e instanceof MobilePurchaseReplayError) {
      return NextResponse.json({ error: e.message }, { status: 409 });
    }

    if (e instanceof MobileBillingVerificationError) {
      return NextResponse.json({ error: e.message }, { status: 402 });
    }

    if (e instanceof MobileBillingConfigError) {
      return NextResponse.json({ error: e.message }, { status: 503 });
    }

    throw e;
  }
}