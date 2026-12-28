# Фоновые карты CosmicBackdrop (стиль Arkana)

**Создано:** 2026-12-27 17:15

## Файлы

| WebP | Назначение |
|------|------------|
| `public/assets/tarot/card-back.webp` | Рубашка |
| `public/assets/tarot/major/00-fool.webp` | Шут |
| `public/assets/tarot/major/17-star.webp` | Звезда |
| `public/assets/tarot/major/18-moon.webp` | Луна |
| `public/assets/tarot/major/19-sun.webp` | Солнце |

Исходники JPG: `public/assets/tarot/_sources/backdrop-v2/arkana-*.jpg`

## Пересборка webp

```cmd
cd /d d:\arcana\webapp
node scripts\convert-backdrop-tarot.mjs
```

## Потребитель

`CosmicBackdrop.tsx` → `ASSETS.tarot` в `lib/assets.ts`

`download-assets.mjs` больше не перезаписывает эти 5 файлов с aitarot.pro.