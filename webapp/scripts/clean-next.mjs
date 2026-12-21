import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", ".next");

if (fs.existsSync(root)) {
  fs.rmSync(root, { recursive: true, force: true });
  console.log("Removed .next");
} else {
  console.log(".next not found — nothing to clean");
}