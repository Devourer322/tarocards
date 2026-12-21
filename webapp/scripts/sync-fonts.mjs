import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const webRoot = path.join(__dirname, "..");
const outDir = path.join(webRoot, "src", "app", "fonts");

/** @type {{ from: string; to: string }[]} */
const copies = [
  {
    from: "@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
    to: "dm-sans-latin.woff2",
  },
  {
    from: "@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2",
    to: "playfair-latin.woff2",
  },
  {
    from: "@fontsource/cinzel/files/cinzel-latin-400-normal.woff2",
    to: "cinzel-latin-400.woff2",
  },
  {
    from: "@fontsource/cinzel/files/cinzel-latin-600-normal.woff2",
    to: "cinzel-latin-600.woff2",
  },
  {
    from: "@fontsource/cinzel/files/cinzel-latin-700-normal.woff2",
    to: "cinzel-latin-700.woff2",
  },
];

fs.mkdirSync(outDir, { recursive: true });

for (const { from, to } of copies) {
  const src = path.join(webRoot, "node_modules", from);
  const dest = path.join(outDir, to);
  if (!fs.existsSync(src)) {
    console.error(`Missing font file: ${src}\nRun: npm install`);
    process.exit(1);
  }
  fs.copyFileSync(src, dest);
  console.log(`fonts: ${to}`);
}