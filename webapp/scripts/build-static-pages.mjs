/**
 * Статическая сборка для GitHub Pages: API и динамические маршруты несовместимы с output: "export".
 * Временно убираем каталоги из app router, затем next build → out/
 */
import { spawnSync } from "node:child_process";
import { access, rename } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const webappRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

/** from (в app) → hidden (рядом, в .gitignore) */
const EXPORT_HIDES = [
  {
    from: resolve(webappRoot, "src/app/api"),
    hidden: resolve(webappRoot, "src/app/__api_disabled_for_export"),
  },
  {
    from: resolve(webappRoot, "src/app/history/[id]"),
    hidden: resolve(webappRoot, "src/app/history/__id_disabled_for_export"),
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
    console.error(`[build:pages] Уже существует ${hidden} — удалите вручную или восстановите проект.`);
    process.exit(1);
  }
  await rename(from, hidden);
  return true;
}

async function restore(from, hidden) {
  if (!(await pathExists(hidden))) return;
  if (await pathExists(from)) {
    console.error(`[build:pages] Конфликт при восстановлении ${from}`);
    process.exit(1);
  }
  await rename(hidden, from);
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

async function main() {
  const moved = await hideForExport();
  let exitCode = 1;
  try {
    exitCode = run("node", ["scripts/prisma-env.mjs", "generate"]);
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