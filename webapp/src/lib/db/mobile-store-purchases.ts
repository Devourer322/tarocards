import type { MobileStorePlatform, SubscriptionPlan, User } from "@prisma/client";
import { prisma } from "@/lib/db/prisma";
import { mapUserToPublic } from "@/lib/db/users";
import type { PublicUser } from "@/lib/db/users";
import { pickHigherSubscriptionPlan } from "@/lib/billing/mobile-store-catalog";

export type RecordMobilePurchaseInput = {
  userId: string;
  platform: MobileStorePlatform;
  productId: string;
  transactionId: string;
  purchaseToken?: string | null;
  planGranted: SubscriptionPlan;
  expiresAt: Date | null;
};

export class MobilePurchaseReplayError extends Error {
  constructor() {
    super("Purchase already processed");
    this.name = "MobilePurchaseReplayError";
  }
}

export async function recordMobileStorePurchaseAndGrantPlan(
  input: RecordMobilePurchaseInput,
): Promise<PublicUser> {
  return prisma.$transaction(async (tx) => {
    const existing = await tx.mobileStorePurchase.findUnique({
      where: {
        platform_transactionId: {
          platform: input.platform,
          transactionId: input.transactionId,
        },
      },
    });

    if (existing) {
      if (existing.userId !== input.userId) {
        throw new MobilePurchaseReplayError();
      }

      const user = await tx.user.findUnique({ where: { id: input.userId } });
      if (!user) {
        throw new MobilePurchaseReplayError();
      }

      return mapUserToPublic(user);
    }

    const user = await tx.user.findUnique({ where: { id: input.userId } });
    if (!user) {
      throw new Error("User not found");
    }

    const nextPlan = pickHigherSubscriptionPlan(user.subscriptionPlan, input.planGranted);

    await tx.mobileStorePurchase.create({
      data: {
        userId: input.userId,
        platform: input.platform,
        productId: input.productId,
        transactionId: input.transactionId,
        purchaseToken: input.purchaseToken ?? null,
        planGranted: input.planGranted,
        expiresAt: input.expiresAt,
      },
    });

    const updated = await tx.user.update({
      where: { id: input.userId },
      data: { subscriptionPlan: nextPlan },
    });

    return mapUserToPublic(updated);
  });
}

export async function findUserById(userId: string): Promise<User | null> {
  return prisma.user.findUnique({ where: { id: userId } });
}