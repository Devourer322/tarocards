/**
 * Проверка DATABASE_URL из webapp/.env.local (без вывода пароля).
 */
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "dotenv";
import { PrismaClient } from "@prisma/client";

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

const url = process.env.DATABASE_URL?.trim() ?? "";
if (!url) {
  console.error("[db:check] Задайте DATABASE_URL в webapp/.env.local");
  process.exit(1);
}

try {
  const normalized = url.replace(/^postgres:\/\//, "postgresql://");
  const { hostname, port } = new URL(normalized);
  console.log(`[db:check] host=${hostname} port=${port || "5432"}`);
} catch {
  console.log("[db:check] Некорректный формат DATABASE_URL");
  process.exit(1);
}

const prisma = new PrismaClient();
try {
  await prisma.$queryRaw`SELECT 1 AS ok`;
  console.log("[db:check] OK — логин принят, можно npm run db:push");
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error("[db:check] FAIL —", message.split("\n")[0]);
  if (message.includes("Authentication failed")) {
    console.error(
      "[db:check] Подсказка: на Windows порт 5432 часто не Docker. " +
        "Используйте 127.0.0.1:5433 из docker-compose.yml или сбросьте том: docker compose down -v"
    );
  }
  process.exit(1);
} finally {
  await prisma.$disconnect();
}