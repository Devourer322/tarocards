/**
 * Локально: выставить подписку dev-аккаунту (Dev Tester / dev-mock-google-id).
 * Usage: node scripts/set-dev-subscription.mjs [FREE|PLUS|PRO]
 */
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "dotenv";
import { PrismaClient } from "@prisma/client";

const DEV_GOOGLE_ID = "dev-mock-google-id";
const DEV_EMAIL = "dev-mock@localhost.arcana";
const DEV_USERNAME = "Dev Tester";

const webappRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = resolve(webappRoot, "..");

for (const file of [
  resolve(webappRoot, ".env.local"),
  resolve(webappRoot, ".env"),
  resolve(repoRoot, ".env"),
]) {
  if (existsSync(file)) {
    config({ path: file, override: false });
  }
}

const rawPlan = (process.argv[2] ?? "PRO").toUpperCase();
const allowed = new Set(["FREE", "PLUS", "PRO"]);
if (!allowed.has(rawPlan)) {
  console.error("[dev-subscription] План должен быть FREE, PLUS или PRO");
  process.exit(1);
}

if (!process.env.DATABASE_URL?.trim()) {
  console.error("[dev-subscription] Задайте DATABASE_URL в webapp/.env.local");
  process.exit(1);
}

const prisma = new PrismaClient();

try {
  const existing = await prisma.user.findFirst({
    where: {
      OR: [
        { googleId: DEV_GOOGLE_ID },
        { email: DEV_EMAIL },
        { username: DEV_USERNAME },
      ],
    },
  });

  if (!existing) {
    console.error(
      "[dev-subscription] Пользователь не найден. Сначала войдите через Dev login в UI.",
    );
    process.exit(1);
  }

  const user = await prisma.user.update({
    where: { id: existing.id },
    data: {
      subscriptionPlan: rawPlan,
      ...(rawPlan === "FREE" ? {} : { availablePractice: { set: 99 } }),
    },
    select: {
      id: true,
      username: true,
      email: true,
      subscriptionPlan: true,
      availablePractice: true,
    },
  });

  console.log("[dev-subscription] OK");
  console.log(JSON.stringify(user, null, 2));
  console.log("[dev-subscription] Обновите страницу или перелогиньтесь (session читает план из БД).");
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error("[dev-subscription] FAIL —", message.split("\n")[0]);
  process.exit(1);
} finally {
  await prisma.$disconnect();
}