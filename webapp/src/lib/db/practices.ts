import type { Practice, Prisma } from "@prisma/client";
import { prisma } from "@/lib/db/prisma";
import {
  resolvePracticeTypeFromReadingId,
  type PracticeResultPayload,
} from "@/lib/db/practice-category";
import type { PublicPractice } from "@/lib/practices/types";
import {
  hasUnlimitedAiReadings,
  isComplimentaryPractice,
} from "@/lib/readings/access-tier";
import { ONBOARDING_CEREMONY_READING_ID } from "@/lib/readings/reading-access-catalog";

export type { PublicPractice } from "@/lib/practices/types";

export class PracticeLimitError extends Error {
  constructor() {
    super("No practices available");
    this.name = "PracticeLimitError";
  }
}

function resolvePracticeCreatedAt(
  practice: Practice,
  result: PracticeResultPayload,
): string {
  if (practice.createdAt instanceof Date) {
    return practice.createdAt.toISOString();
  }

  if (
    result &&
    typeof result === "object" &&
    "completedAt" in result &&
    typeof result.completedAt === "string"
  ) {
    return result.completedAt;
  }

  return new Date().toISOString();
}

export function mapPracticeToPublic(practice: Practice): PublicPractice {
  const result = practice.result as PracticeResultPayload;

  return {
    id: practice.id,
    practiceId: practice.practiceId,
    type: practice.type,
    result,
    createdAt: resolvePracticeCreatedAt(practice, result),
  };
}

export async function createPracticeForUser(params: {
  userId: string;
  practiceId: string;
  result: PracticeResultPayload;
}): Promise<{ practice: PublicPractice; availablePractice: number }> {
  return prisma.$transaction(async (tx) => {
    const user = await tx.user.findUnique({
      where: { id: params.userId },
      select: {
        availablePractice: true,
        subscriptionPlan: true,
        onboardingCompletedAt: true,
      },
    });

    if (!user) {
      throw new PracticeLimitError();
    }

    const complimentary =
      isComplimentaryPractice(params.practiceId) ||
      (params.practiceId === ONBOARDING_CEREMONY_READING_ID &&
        user.onboardingCompletedAt === null);
    const plan =
      user.subscriptionPlan === "PLUS" || user.subscriptionPlan === "PRO"
        ? user.subscriptionPlan
        : "FREE";
    const unlimited = hasUnlimitedAiReadings({
      subscriptionPlan: plan,
      availablePractice: user.availablePractice,
    });

    if (!complimentary && !unlimited && user.availablePractice <= 0) {
      throw new PracticeLimitError();
    }

    const practice = await tx.practice.create({
      data: {
        practiceId: params.practiceId,
        type: resolvePracticeTypeFromReadingId(params.practiceId),
        userId: params.userId,
        result: params.result as Prisma.InputJsonValue,
      },
    });

    const shouldDecrement = !complimentary && !unlimited;

    const updatedUser = shouldDecrement
      ? await tx.user.update({
          where: { id: params.userId },
          data: {
            availablePractice: { decrement: 1 },
          },
          select: { availablePractice: true },
        })
      : { availablePractice: user.availablePractice };

    return {
      practice: mapPracticeToPublic(practice),
      availablePractice: updatedUser.availablePractice,
    };
  });
}

export async function listPracticesForUser(userId: string): Promise<PublicPractice[]> {
  const practices = await prisma.practice.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });

  return practices.map(mapPracticeToPublic);
}

export async function getPracticeForUser(
  userId: string,
  practiceRecordId: string,
): Promise<PublicPractice | null> {
  const practice = await prisma.practice.findFirst({
    where: {
      id: practiceRecordId,
      userId,
    },
  });

  if (!practice) {
    return null;
  }

  return mapPracticeToPublic(practice);
}
