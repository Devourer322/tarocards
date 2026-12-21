/**
 * Статическая сборка для GitHub Pages: API и динамические маршруты несовместимы с output: "export".
 * Каталоги переносятся в `.export-stash/` (вне src/app), чтобы Next и tsc их не собирали.
 */
import { spawnSync } from "node:child_process";
import { access, cp, mkdir, rename, rm } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const webappRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const stashRoot = resolve(webappRoot, ".export-stash");

/** from (в app router) → hidden (вне src/) */
const EXPORT_HIDES = [
  {
    from: resolve(webappRoot, "src/app/api"),
    hidden: resolve(stashRoot, "app-api"),
  },
  {
    from: resolve(webappRoot, "src/app/history/[id]"),
    hidden: resolve(stashRoot, "history-id"),
  },
];

async function pathExists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function moveAside(from, hidden) {
  if (!(await pathExists(from))) {
    if (await pathExists(hidden)) {
      return false;
    }
    console.error(`[build:pages] Не найден каталог ${from}`);
    process.exit(1);
  }
  if (await pathExists(hidden)) {
    console.error(
      `[build:pages] Уже существует ${hidden}. Удалите webapp/.export-stash и повторите.`,
    );
    process.exit(1);
  }
  await mkdir(dirname(hidden), { recursive: true });
  try {
    await rename(from, hidden);
  } catch (err) {
    const code = err && typeof err === "object" && "code" in err ? err.code : undefined;
    if (code !== "EPERM" && code !== "EXDEV" && code !== "EBUSY") {
      throw err;
    }
    console.warn(`[build:pages] rename не удался (${String(code)}), копируем → ${hidden}`);
    await cp(from, hidden, { recursive: true });
    await rm(from, { recursive: true, force: true });
  }
  return true;
}

async function restorePath(from, hidden) {
  try {
    await rename(hidden, from);
  } catch (err) {
    const code = err && typeof err === "object" && "code" in err ? err.code : undefined;
    if (code !== "EPERM" && code !== "EXDEV" && code !== "EBUSY") {
      throw err;
    }
    await cp(hidden, from, { recursive: true });
    await rm(hidden, { recursive: true, force: true });
  }
}

async function restore(from, hidden) {
  if (!(await pathExists(hidden))) return;
  if (await pathExists(from)) {
    console.error(`[build:pages] Конфликт при восстановлении ${from}`);
    process.exit(1);
  }
  await mkdir(dirname(from), { recursive: true });
  await restorePath(from, hidden);
}

async function hideForExport() {
  const moved = [];
  for (const { from, hidden } of EXPORT_HIDES) {
    if (await moveAside(from, hidden)) {
      moved.push({ from, hidden });
    }
  }
  return moved;
}

async function restoreAll(moved) {
  for (const { from, hidden } of [...moved].reverse()) {
    await restore(from, hidden);
  }
}

function run(cmd, args) {
  const result = spawnSync(cmd, args, {
    cwd: webappRoot,
    stdio: "inherit",
    env: { ...process.env, GITHUB_PAGES: "true" },
    shell: true,
  });
  return result.status === null ? 1 : result.status;
}

async function ensurePrismaClient() {
  const clientEntry = resolve(webappRoot, "node_modules/.prisma/client/index.js");
  if (await pathExists(clientEntry)) {
    return 0;
  }
  return run("node", ["scripts/prisma-env.mjs", "generate"]);
}

async function main() {
  const moved = await hideForExport();
  let exitCode = 1;
  try {
    exitCode = await ensurePrismaClient();
    if (exitCode !== 0) return;

    exitCode = run("npx", ["next", "build"]);
  } finally {
    await restoreAll(moved);
  }
  process.exit(exitCode);
}

main().catch(async (err) => {
  console.error(err);
  process.exit(1);
});