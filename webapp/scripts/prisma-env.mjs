/**
 * Prisma CLI читает только `.env` рядом со schema, не Next.js `.env.local`.
 * Перед prisma подгружаем webapp/.env.local (канонический файл для dev).
 */
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "dotenv";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const webappRoot = resolve(scriptDir, "..");
const repoRoot = resolve(webappRoot, "..");

const envFiles = [
  resolve(webappRoot, ".env.local"),
  resolve(webappRoot, ".env"),
  resolve(repoRoot, ".env"),
  resolve(repoRoot, "prisma", ".env"),
];

for (const file of envFiles) {
  if (existsSync(file)) {
    config({ path: file, override: false });
  }
}

const prismaArgs = process.argv.slice(2);
const subcommand = prismaArgs[0] ?? "";
const needsDatabase = subcommand === "db" || subcommand === "migrate" || subcommand === "studio";

if (!process.env.DATABASE_URL?.trim()) {
  if (subcommand === "generate") {
    process.env.DATABASE_URL = "postgresql://127.0.0.1:5432/arcana?schema=public";
  } else if (needsDatabase) {
    console.error(
      "[prisma] Не найден DATABASE_URL.\n" +
        "  Заполните webapp/.env.local (см. docs/env.local.template), например:\n" +
        "  DATABASE_URL=postgresql://arcana:arcana@localhost:5432/arcana"
    );
    process.exit(1);
  }
}

const result = spawnSync("prisma", prismaArgs, {
  cwd: webappRoot,
  stdio: "inherit",
  env: process.env,
  shell: true,
});

process.exit(result.status === null ? 1 : result.status);