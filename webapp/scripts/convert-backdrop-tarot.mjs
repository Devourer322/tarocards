import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const webappRoot = path.join(__dirname, "..");
const srcDir =
  process.argv[2] ??
  process.env.BACKDROP_SRC_DIR ??
  path.join(webappRoot, "public", "assets", "tarot", "_sources", "backdrop-v2");

const map = [
  ["arkana-card-back.jpg", "public/assets/tarot/card-back.webp"],
  ["arkana-00-fool.jpg", "public/assets/tarot/major/00-fool.webp"],
  ["arkana-17-star.jpg", "public/assets/tarot/major/17-star.webp"],
  ["arkana-18-moon.jpg", "public/assets/tarot/major/18-moon.webp"],
  ["arkana-19-sun.jpg", "public/assets/tarot/major/19-sun.webp"],
];

for (const [file, dest] of map) {
  const input = path.join(srcDir, file);
  const output = path.join(webappRoot, dest);
  await sharp(input).webp({ quality: 88 }).toFile(output);
  console.log("OK", dest);
}