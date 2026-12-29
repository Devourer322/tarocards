import { randomBytes } from "node:crypto";
import type { SubscriptionPlan, User } from "@prisma/client";
import { prisma } from "@/lib/db/prisma";
import { isValidBirthDateInput, parseBirthDateInput } from "@/lib/numerology/destiny-number";
import type { SubscriptionPlan as PublicSubscriptionPlan } from "@/lib/readings/access-tier";

export type PublicUser = {
  id: string;
  username: string;
  email: string | null;
  googleId: string | null;
  avatarUrl: string | null;
  telegramId: string | null;
  availablePractice: number;
  subscriptionPlan: PublicSubscriptionPlan;
  birthDate: string | null;
  birthTimeApprox: string | null;
  onboardingCompletedAt: string | null;
  createdAt: string;
  isGuest: boolean;
};

export function isGuestUser(
  user: Pick<User, "email" | "googleId" | "appleId" | "telegramId">,
): boolean {
  return !user.googleId && !user.appleId && !user.email && !user.telegramId;
}

function mapSubscriptionPlan(plan: SubscriptionPlan | string | undefined): PublicSubscriptionPlan {
  if (plan === "PLUS" || plan === "PRO") {
    return plan;
  }

  return "FREE";
}

export type GoogleUserInput = {
  googleId: string;
  email: string | null;
  name: string;
  avatarUrl: string | null;
};

export type AppleUserInput = {
  appleId: string;
  email: string | null;
  name: string;
};

export type TelegramUserInput = {
  telegramId: string;
  displayName: string;
  avatarUrl: string | null;
};

export function mapUserToPublic(user: User): PublicUser {
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    googleId: user.googleId,
    avatarUrl: user.avatarUrl,
    telegramId: user.telegramId,
    availablePractice: user.availablePractice,
    subscriptionPlan: mapSubscriptionPlan(
      "subscriptionPlan" in user ? user.subscriptionPlan : undefined,
    ),
    birthDate: user.birthDate?.toISOString() ?? null,
    birthTimeApprox: user.birthTimeApprox ?? null,
    onboardingCompletedAt: user.onboardingCompletedAt?.toISOString() ?? null,
    createdAt: user.createdAt.toISOString(),
    isGuest: isGuestUser(user),
  };
}

const BIRTH_TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

export type UpdateUserProfileInput = {
  username?: string;
  birthDate?: string;
  birthTimeApprox?: string;
  completeOnboarding?: boolean;
};

export class UserProfileValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "UserProfileValidationError";
  }
}

export async function updateUserProfile(
  userId: string,
  input: UpdateUserProfileInput,
): Promise<User> {
  const existing = await getUserById(userId);

  if (!existing) {
    throw new UserProfileValidationError("User not found");
  }

  const data: {
    username?: string;
    birthDate?: Date;
    birthTimeApprox?: string;
    onboardingCompletedAt?: Date;
  } = {};

  if (input.username !== undefined) {
    const trimmed = input.username.trim().replace(/\s+/g, " ");

    if (trimmed.length < 2) {
      throw new UserProfileValidationError("Имя слишком короткое");
    }

    data.username = await generateUniqueUsername(trimmed);
  }

  if (input.birthDate !== undefined) {
    if (!isValidBirthDateInput(input.birthDate)) {
      throw new UserProfileValidationError("Некорректная дата рождения");
    }

    const parsed = parseBirthDateInput(input.birthDate);
    if (!parsed) {
      throw new UserProfileValidationError("Некорректная дата рождения");
    }

    data.birthDate = parsed;
  }

  if (input.birthTimeApprox !== undefined) {
    if (!BIRTH_TIME_PATTERN.test(input.birthTimeApprox)) {
      throw new UserProfileValidationError("Некорректное время");
    }

    data.birthTimeApprox = input.birthTimeApprox;
  }

  if (input.completeOnboarding) {
    const birthDate = data.birthDate ?? existing.birthDate;
    const username = data.username ?? existing.username;

    if (!birthDate) {
      throw new UserProfileValidationError("Укажите дату рождения");
    }

    if (!username.trim() || username.trim().length < 2) {
      throw new UserProfileValidationError("Укажите имя");
    }

    data.onboardingCompletedAt = new Date();
  }

  if (
    data.username === undefined &&
    data.birthDate === undefined &&
    data.birthTimeApprox === undefined &&
    data.onboardingCompletedAt === undefined
  ) {
    throw new UserProfileValidationError("Нет данных для обновления");
  }

  return prisma.user.update({
    where: { id: userId },
    data,
  });
}

function normalizeUsername(name: string): string {
  const trimmed = name.trim().replace(/\s+/g, " ");

  return trimmed.length > 0 ? trimmed : "Искатель";
}

async function generateUniqueUsername(baseName: string): Promise<string> {
  const base = normalizeUsername(baseName);
  let candidate = base;
  let suffix = 2;

  while (await prisma.user.findUnique({ where: { username: candidate } })) {
    candidate = `${base} ${suffix}`;
    suffix += 1;
  }

  return candidate;
}

export async function createGuestUser(): Promise<User> {
  const suffix = randomBytes(3).toString("hex");
  const username = await generateUniqueUsername(`Гость ${suffix}`);

  return prisma.user.create({
    data: { username },
  });
}

async function mergeGuestIntoUser(guestId: string, targetUserId: string): Promise<void> {
  if (guestId === targetUserId) {
    return;
  }

  await prisma.$transaction([
    prisma.practice.updateMany({
      where: { userId: guestId },
      data: { userId: targetUserId },
    }),
    prisma.mobileRefreshToken.deleteMany({
      where: { userId: guestId },
    }),
    prisma.user.delete({
      where: { id: guestId },
    }),
  ]);
}

export async function authenticateGoogleForMobile(
  linkedGuestUserId: string | null,
  input: GoogleUserInput,
): Promise<User> {
  if (linkedGuestUserId) {
    const guest = await getUserById(linkedGuestUserId);

    if (guest && isGuestUser(guest)) {
      const existingByGoogle = await prisma.user.findUnique({
        where: { googleId: input.googleId },
      });

      if (existingByGoogle && existingByGoogle.id !== guest.id) {
        await mergeGuestIntoUser(guest.id, existingByGoogle.id);

        return prisma.user.update({
          where: { id: existingByGoogle.id },
          data: {
            email: input.email ?? existingByGoogle.email,
            avatarUrl: input.avatarUrl ?? existingByGoogle.avatarUrl,
          },
        });
      }

      if (input.email) {
        const existingByEmail = await prisma.user.findUnique({
          where: { email: input.email },
        });

        if (existingByEmail && existingByEmail.id !== guest.id) {
          await mergeGuestIntoUser(guest.id, existingByEmail.id);

          return prisma.user.update({
            where: { id: existingByEmail.id },
            data: {
              googleId: input.googleId,
              avatarUrl: input.avatarUrl ?? existingByEmail.avatarUrl,
            },
          });
        }
      }

      const username = guest.username.startsWith("Гость")
        ? await generateUniqueUsername(input.name)
        : guest.username;

      return prisma.user.update({
        where: { id: guest.id },
        data: {
          username,
          email: input.email,
          googleId: input.googleId,
          avatarUrl: input.avatarUrl ?? guest.avatarUrl,
        },
      });
    }
  }

  return findOrCreateGoogleUser(input);
}

export async function authenticateAppleForMobile(
  linkedGuestUserId: string | null,
  input: AppleUserInput,
): Promise<User> {
  if (linkedGuestUserId) {
    const guest = await getUserById(linkedGuestUserId);

    if (guest && isGuestUser(guest)) {
      const existingByApple = await prisma.user.findUnique({
        where: { appleId: input.appleId },
      });

      if (existingByApple && existingByApple.id !== guest.id) {
        await mergeGuestIntoUser(guest.id, existingByApple.id);

        return prisma.user.update({
          where: { id: existingByApple.id },
          data: {
            email: input.email ?? existingByApple.email,
          },
        });
      }

      if (input.email) {
        const existingByEmail = await prisma.user.findUnique({
          where: { email: input.email },
        });

        if (existingByEmail && existingByEmail.id !== guest.id) {
          await mergeGuestIntoUser(guest.id, existingByEmail.id);

          return prisma.user.update({
            where: { id: existingByEmail.id },
            data: {
              appleId: input.appleId,
            },
          });
        }
      }

      const username = guest.username.startsWith("Гость")
        ? await generateUniqueUsername(input.name)
        : guest.username;

      return prisma.user.update({
        where: { id: guest.id },
        data: {
          username,
          email: input.email ?? guest.email,
          appleId: input.appleId,
        },
      });
    }
  }

  return findOrCreateAppleUser(input);
}

export async function findOrCreateGoogleUser(input: GoogleUserInput): Promise<User> {
  const existingByGoogle = await prisma.user.findUnique({
    where: { googleId: input.googleId },
  });

  if (existingByGoogle) {
    return prisma.user.update({
      where: { id: existingByGoogle.id },
      data: {
        email: input.email ?? existingByGoogle.email,
        avatarUrl: input.avatarUrl ?? existingByGoogle.avatarUrl,
      },
    });
  }

  if (input.email) {
    const existingByEmail = await prisma.user.findUnique({
      where: { email: input.email },
    });

    if (existingByEmail) {
      return prisma.user.update({
        where: { id: existingByEmail.id },
        data: {
          googleId: input.googleId,
          avatarUrl: input.avatarUrl ?? existingByEmail.avatarUrl,
        },
      });
    }
  }

  const username = await generateUniqueUsername(input.name);

  return prisma.user.create({
    data: {
      username,
      email: input.email,
      googleId: input.googleId,
      avatarUrl: input.avatarUrl,
    },
  });
}

export async function findOrCreateAppleUser(input: AppleUserInput): Promise<User> {
  const existingByApple = await prisma.user.findUnique({
    where: { appleId: input.appleId },
  });

  if (existingByApple) {
    return prisma.user.update({
      where: { id: existingByApple.id },
      data: {
        email: input.email ?? existingByApple.email,
      },
    });
  }

  if (input.email) {
    const existingByEmail = await prisma.user.findUnique({
      where: { email: input.email },
    });

    if (existingByEmail) {
      return prisma.user.update({
        where: { id: existingByEmail.id },
        data: {
          appleId: input.appleId,
        },
      });
    }
  }

  const username = await generateUniqueUsername(input.name);

  return prisma.user.create({
    data: {
      username,
      email: input.email,
      appleId: input.appleId,
    },
  });
}

export async function findOrCreateTelegramUser(input: TelegramUserInput): Promise<User> {
  const existing = await prisma.user.findUnique({
    where: { telegramId: input.telegramId },
  });

  if (existing) {
    return prisma.user.update({
      where: { id: existing.id },
      data: {
        avatarUrl: input.avatarUrl ?? existing.avatarUrl,
      },
    });
  }

  const username = await generateUniqueUsername(input.displayName);

  return prisma.user.create({
    data: {
      username,
      telegramId: input.telegramId,
      avatarUrl: input.avatarUrl,
    },
  });
}

export async function getUserById(id: string): Promise<User | null> {
  return prisma.user.findUnique({ where: { id } });
}

/** Локальный тест без Google OAuth (только при AUTH_DEV_LOGIN=true). */
export async function findOrCreateDevMockUser(): Promise<User> {
  return findOrCreateGoogleUser({
    googleId: "dev-mock-google-id",
    email: "dev-mock@localhost.arcana",
    name: "Dev Tester",
    avatarUrl: null,
  });
}
