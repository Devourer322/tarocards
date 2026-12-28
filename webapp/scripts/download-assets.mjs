import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..", "public", "assets");

const thumbNames = [
  "general",
  "yes-no",
  "celtic-cross",
  "love-feelings",
  "love-connection",
  "love-future",
  "love-reconciliation",
  "daily",
  "monthly",
  "seasonal",
  "year-ahead",
];

/** @type {{ url: string; dest: string }[]} */
const files = [
  {
    url: "https://cdn.aitarot.pro/brand/v2/logo.png",
    dest: "brand/logo.png",
  },
  {
    url: "https://www.aitarot.pro/imgs/icons/creem.png",
    dest: "brand/creem.png",
  },
  {
    url: "https://www.aitarot.pro/preview.png",
    dest: "brand/preview.png",
  },
  // CosmicBackdrop majors + card-back: локальные Arkana (см. public/assets/tarot/_sources/backdrop-v2, scripts/convert-backdrop-tarot.mjs)
  {
    url: "https://cdn.aitarot.pro/tarot/scenarios/v2/thumbs/yearly.webp",
    dest: "tarot/scenarios/yearly.webp",
  },
  {
    url: "https://cdn.aitarot.pro/tarot/tools/v1/thumbs/options.jpg",
    dest: "tarot/scenarios/options.jpg",
  },
  ...thumbNames.map((name) => ({
    url: `https://cdn.aitarot.pro/tarot/scenarios/v1/thumbs/${name}.webp`,
    dest: `tarot/scenarios/${name}.webp`,
  })),
];

async function download(url, dest) {
  const full = path.join(root, dest);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`${url} → HTTP ${res.status}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(full, buf);
  console.log("OK", dest, buf.length);
}

for (const f of files) {
  await download(f.url, f.dest);
}

console.log(`Done: ${files.length} files → ${root}`);