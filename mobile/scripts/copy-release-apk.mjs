import { copyFileSync, mkdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = path.join(
  root,
  "android/app/build/outputs/apk/release/app-release.apk",
);
const outDir = path.join(root, "dist");
const dest = path.join(outDir, "arcana-mobile-release.apk");

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dest);
const { size } = statSync(dest);
console.log(`Copied ${dest} (${Math.round(size / 1024 / 1024)} MiB)`);