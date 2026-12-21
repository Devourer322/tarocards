/**
 * Статическая сборка для GitHub Pages: API routes несовместимы с output: "export".
 * Временно убираем src/app/api, затем next build → out/
 */
import { spawnSync } from "node:child_process";
import { access, rename } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const webappRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const apiDir = resolve(webappRoot, "src/app/api");
const apiHidden = resolve(webappRoot, "src/app/__api_disabled_for_export");

async function pathExists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function restoreApi() {
  if (await pathExists(apiHidden)) {
    if (await pathExists(apiDir)) {
      console.error(
        "[build:pages] Конфликт: и api, и __api_disabled_for_export существуют. Удалите вручную __api_disabled_for_export.",
      );
      process.exit(1);
    }
    await rename(apiHidden, apiDir);
  }
}

async function hideApi() {
  if (!(await pathExists(apiDir))) {
    if (await pathExists(apiHidden)) {
      return false;
    }
    console.error("[build:pages] Не найден каталог src/app/api");
    process.exit(1);
  }
  await rename(apiDir, apiHidden);
  return true;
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
  const moved = await hideApi();
  let exitCode = 1;
  try {
    exitCode = run("node", ["scripts/prisma-env.mjs", "generate"]);
    if (exitCode !== 0) return;

    exitCode = run("npx", ["next", "build"]);
  } finally {
    if (moved) {
      await restoreApi();
    }
  }
  process.exit(exitCode);
}

main().catch(async (err) => {
  console.error(err);
  await restoreApi().catch(() => {});
  process.exit(1);
});