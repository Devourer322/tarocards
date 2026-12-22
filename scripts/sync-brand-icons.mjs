/**
 * Раскладывает icon-source.jpg → web logo, Next icons, Android mipmaps.
 * Источник: webapp/public/assets/brand/icon-source.jpg (1024×1024, знак Arcana).
 */
import { readFileSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SOURCE = path.join(ROOT, 'webapp/public/assets/brand/icon-source.jpg');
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

const APP_TITLE = 'АРКАНА';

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

async function main() {
  const sourceBuffer = readFileSync(SOURCE);
  const mark = await knockOutLightBackground(sourceBuffer);

  const logoOut = path.join(ROOT, 'webapp/public/assets/brand/logo.png');
  await writePng(await composeBrandTile(mark, 512, { withTitle: true }), logoOut);

  const appDir = path.join(ROOT, 'webapp/src/app');
  await writePng(await composeBrandTile(mark, 32, { withTitle: false }), path.join(appDir, 'icon.png'));
  await writePng(
    await composeBrandTile(mark, 180, { withTitle: true }),
    path.join(appDir, 'apple-icon.png'),
  );

  const favicon32 = await (
    await composeBrandTile(mark, 32, { withTitle: false })
  )
    .png()
    .toBuffer();
  const favicon16 = await (
    await composeBrandTile(mark, 16, { withTitle: false })
  )
    .png()
    .toBuffer();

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
  await writePng(await composeBrandTile(mark, 512, { withTitle: true }), legacyStyle);

  const androidRes = path.join(ROOT, 'mobile/android/app/src/main/res');
  for (const [folder, size] of Object.entries(ANDROID_DENSITIES)) {
    const outDir = path.join(androidRes, folder);
    const tile = await composeBrandTile(mark, size, { withTitle: true });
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
    await writePng(
      await composeBrandTile(mark, px, { withTitle: px >= 58 }),
      path.join(iosSet, name),
    );
  }

  console.log('Brand icons synced from', SOURCE);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});