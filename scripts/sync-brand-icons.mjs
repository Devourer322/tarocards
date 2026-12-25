/**
 * Раскладывает icon-source.jpg → web logo, Next icons, Android mipmaps.
 * Источник: icon-source-raw.png | icon-source-raw.jpg | icon-source.jpg (знак Arkana).
 */
import { existsSync, readFileSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SOURCE = path.join(ROOT, 'webapp/public/assets/brand/icon-source.jpg');
const SOURCE_RAW = path.join(ROOT, 'webapp/public/assets/brand/icon-source-raw.jpg');
const SOURCE_RAW_PNG = path.join(ROOT, 'webapp/public/assets/brand/icon-source-raw.png');
const SOURCE_MUSE_PNG = path.join(
  ROOT,
  'webapp/public/assets/brand/Иконка ARKANA_ мраморная муза в золоте.png',
);
/** Квадратная плитка лаунчера (без letterbox по бокам). */
const ICON_APP = path.join(ROOT, 'webapp/public/assets/brand/icon-app.png');
const BRAND_BG = { r: 10, g: 1, b: 24, alpha: 1 }; // #0a0118

const ANDROID_DENSITIES = {
  'mipmap-mdpi': 48,
  'mipmap-hdpi': 72,
  'mipmap-xhdpi': 96,
  'mipmap-xxhdpi': 144,
  'mipmap-xxxhdpi': 192,
};

/** Убирает светлую шахматку прозрачности из экспорта генератора. */
async function knockOutLightBackground(input) {
  const { data, info } = await sharp(input)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const pixels = Buffer.from(data);
  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];
    const isNearWhite = r > 235 && g > 235 && b > 235;
    const isCheckerGray =
      Math.abs(r - g) < 12 &&
      Math.abs(g - b) < 12 &&
      r >= 155 &&
      r <= 235;
    if (isNearWhite || isCheckerGray) {
      pixels[i + 3] = 0;
    }
  }

  return sharp(pixels, {
    raw: { width: info.width, height: info.height, channels: 4 },
  });
}

async function writePng(pipeline, dest) {
  await mkdir(path.dirname(dest), { recursive: true });
  await pipeline.png({ compressionLevel: 9 }).toFile(dest);
}

const APP_TITLE = 'ARKANA';

/**
 * @param {import('sharp').Sharp} mark — знак без фона
 * @param {number} sizePx
 * @param {{ withTitle?: boolean }} opts
 */
async function composeBrandTile(mark, sizePx, { withTitle = false } = {}) {
  const canvas = sharp({
    create: {
      width: sizePx,
      height: sizePx,
      channels: 4,
      background: BRAND_BG,
    },
  });

  const emblemSize = withTitle ? Math.round(sizePx * 0.58) : sizePx;
  const emblemTop = withTitle ? Math.round(sizePx * 0.1) : 0;
  const emblemBuf = await mark
    .clone()
    .resize(emblemSize, emblemSize, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  const layers = [
    {
      input: emblemBuf,
      top: emblemTop,
      left: Math.round((sizePx - emblemSize) / 2),
    },
  ];

  if (withTitle) {
    const fontSize = Math.max(10, Math.round(sizePx * 0.105));
    const letterSpacing = Math.max(0.5, fontSize * 0.06);
    const textY = Math.round(sizePx * 0.9);
    const svg = `<svg width="${sizePx}" height="${sizePx}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#B8863C"/>
      <stop offset="50%" stop-color="#D4A574"/>
      <stop offset="100%" stop-color="#E8C99A"/>
    </linearGradient>
  </defs>
  <text x="50%" y="${textY}" text-anchor="middle"
    font-family="Georgia, 'Times New Roman', serif" font-weight="700"
    font-size="${fontSize}" fill="url(#gold)" letter-spacing="${letterSpacing}px">${APP_TITLE}</text>
</svg>`;
    layers.push({
      input: Buffer.from(svg),
      top: 0,
      left: 0,
    });
  }

  return canvas.composite(layers);
}

/**
 * Вырезает центральную квадратную иконку из мокапа (тёмные поля по бокам ≠ #000).
 * Порог яркости колонки/строки подобран под icon-source-raw.jpg (~39 vs ~330 в центре).
 */
async function extractSquareAppIcon(inputBuffer) {
  const COLUMN_MEAN_THRESHOLD = 42;
  const { data, info } = await sharp(inputBuffer).raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;

  const colMean = (x) => {
    let sum = 0;
    for (let y = 0; y < height; y++) {
      const i = (y * width + x) * 3;
      sum += data[i] + data[i + 1] + data[i + 2];
    }
    return sum / height;
  };
  const rowMean = (y) => {
    let sum = 0;
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 3;
      sum += data[i] + data[i + 1] + data[i + 2];
    }
    return sum / width;
  };

  let minX = width;
  let maxX = 0;
  for (let x = 0; x < width; x++) {
    if (colMean(x) > COLUMN_MEAN_THRESHOLD) {
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
    }
  }
  let minY = height;
  let maxY = 0;
  for (let y = 0; y < height; y++) {
    if (rowMean(y) > COLUMN_MEAN_THRESHOLD) {
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);
    }
  }

  const cw = maxX - minX + 1;
  const ch = maxY - minY + 1;
  const side = Math.max(cw, ch);
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  let left = Math.round(cx - side / 2);
  let top = Math.round(cy - side / 2);
  left = Math.max(0, Math.min(left, width - side));
  top = Math.max(0, Math.min(top, height - side));

  return sharp(inputBuffer).extract({ left, top, width: side, height: side });
}

/**
 * @returns {{ mark: import('sharp').Sharp, mode: 'full' | 'emblem' }}
 */
function resolveRawIconPath() {
  if (existsSync(SOURCE_RAW_PNG)) return SOURCE_RAW_PNG;
  if (existsSync(SOURCE_RAW)) return SOURCE_RAW;
  if (existsSync(SOURCE_MUSE_PNG)) return SOURCE_MUSE_PNG;
  return null;
}

async function prepareMark() {
  const rawPath = resolveRawIconPath();
  if (rawPath) {
    const square = await extractSquareAppIcon(readFileSync(rawPath));
    const appPng = await square.clone().png().toBuffer();
    await writePng(sharp(appPng), ICON_APP);
    const jpeg = await square.clone().jpeg({ quality: 92 }).toBuffer();
    await writeFile(SOURCE, jpeg);
    return { mark: sharp(appPng), mode: 'full' };
  }

  if (existsSync(ICON_APP)) {
    const buf = readFileSync(ICON_APP);
    return { mark: sharp(buf), mode: 'full' };
  }

  const sourceBuffer = readFileSync(SOURCE);
  const meta = await sharp(sourceBuffer).metadata();
  const aspect = (meta.width ?? 1) / (meta.height ?? 1);
  const mode = aspect >= 0.82 && aspect <= 1.22 ? 'full' : 'emblem';
  if (mode === 'full') {
    return { mark: sharp(sourceBuffer), mode };
  }
  return { mark: await knockOutLightBackground(sourceBuffer), mode };
}

function scaleFullIcon(mark, sizePx) {
  return mark.clone().resize(sizePx, sizePx, { fit: 'cover', position: 'centre' });
}

async function renderTile(mark, mode, sizePx, { withTitle = false } = {}) {
  if (mode === 'full') {
    return scaleFullIcon(mark, sizePx);
  }
  return composeBrandTile(mark, sizePx, { withTitle });
}

async function main() {
  const { mark, mode } = await prepareMark();
  const useTitle = mode === 'emblem';

  const logoOut = path.join(ROOT, 'webapp/public/assets/brand/logo.png');
  await writePng(await renderTile(mark, mode, 512, { withTitle: useTitle }), logoOut);

  const appDir = path.join(ROOT, 'webapp/src/app');
  await writePng(await renderTile(mark, mode, 32, { withTitle: false }), path.join(appDir, 'icon.png'));
  await writePng(await renderTile(mark, mode, 180, { withTitle: useTitle }), path.join(appDir, 'apple-icon.png'));

  const favicon32 = await (await renderTile(mark, mode, 32, { withTitle: false })).png().toBuffer();
  const favicon16 = await (await renderTile(mark, mode, 16, { withTitle: false })).png().toBuffer();

  let faviconIco;
  try {
    const { default: pngToIco } = await import('png-to-ico');
    faviconIco = await pngToIco([favicon16, favicon32]);
  } catch {
    faviconIco = favicon32;
  }
  await writeFile(path.join(appDir, 'favicon.ico'), faviconIco);

  const legacyStyle = path.join(
    ROOT,
    'docs/tasks/new_style/current/assets/brand/logo.png',
  );
  await writePng(await renderTile(mark, mode, 512, { withTitle: useTitle }), legacyStyle);

  const androidRes = path.join(ROOT, 'mobile/android/app/src/main/res');
  for (const [folder, size] of Object.entries(ANDROID_DENSITIES)) {
    const outDir = path.join(androidRes, folder);
    const tile = await renderTile(mark, mode, size, { withTitle: useTitle });
    await writePng(tile, path.join(outDir, 'ic_launcher.png'));
    await writePng(tile, path.join(outDir, 'ic_launcher_round.png'));
  }

  const iosSet = path.join(
    ROOT,
    'mobile/ios/ArcanaMobile/Images.xcassets/AppIcon.appiconset',
  );
  const iosSizes = [
    ['Icon-App-20x20@2x.png', 40],
    ['Icon-App-20x20@3x.png', 60],
    ['Icon-App-29x29@2x.png', 58],
    ['Icon-App-29x29@3x.png', 87],
    ['Icon-App-40x40@2x.png', 80],
    ['Icon-App-40x40@3x.png', 120],
    ['Icon-App-60x60@2x.png', 120],
    ['Icon-App-60x60@3x.png', 180],
    ['Icon-App-1024x1024@1x.png', 1024],
  ];
  for (const [name, px] of iosSizes) {
    const title = useTitle && px >= 58;
    await writePng(await renderTile(mark, mode, px, { withTitle: title }), path.join(iosSet, name));
  }

  const rawUsed = resolveRawIconPath();
  console.log(`Brand icons synced (${mode}) from`, rawUsed ?? SOURCE);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});