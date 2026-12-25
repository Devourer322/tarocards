# Implementation report

## Иконка

- Источник: `Иконка ARKANA_ мраморная муза в золоте.png` (режим `full`, без дублирования текста).
- `npm run brand:sync-icons` обновил:
  - `webapp/public/assets/brand/logo.png`, `icon-app.png`, `icon-source.jpg`
  - `webapp/src/app/icon.png`, `apple-icon.png`, `favicon.ico`
  - Android mipmaps, iOS AppIcon, `docs/tasks/new_style/current/assets/brand/logo.png`

## Название

| Область | Было | Стало |
|---------|------|-------|
| EN UI / SEO | Arcana | Arkana |
| RU UI | Аркана | без изменений |
| Header/Footer | хардкод | `messages.header.brandName` |
| Mobile `displayName` | ArcanaMobile | Arkana |

## Mobile

Для иконки на устройстве нужна пересборка debug/release APK после синка.

## Не трогали

`com.arcana.app`, `getTarotArcanaLabel`, major/minor arcana в коде таро.