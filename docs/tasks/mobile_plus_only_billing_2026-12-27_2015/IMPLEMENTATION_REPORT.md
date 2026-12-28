# IMPLEMENTATION_REPORT

## UI / копирайт

- `PREMIUM_BADGE` → **Plus** (`reading-access-catalog.ts`)
- Mobile: `strings.ts`, `premium-strings.ts`, Profile «Подписка Plus»
- `PremiumScreen` — 4 карточки периодов, без Pro
- `PracticeAccessBadge` — маппинг старого бейджа с API на Plus

## Каталог SKU

`webapp/src/lib/billing/mobile-store-catalog.ts`:

| productId | months |
|-----------|--------|
| arcana_plus_1m | 1 |
| arcana_plus_3m | 3 |
| arcana_plus_6m | 6 |
| arcana_plus_12m | 12 |

Legacy (`arcana_plus_monthly`, `arcana_pro_yearly`, …) — только в `planFromMobileStoreProductId` для verify.

## Деплой / магазины

1. **Webapp** на VPS (каталог API + бейджи в `/api/readings/access`).
2. **Google Play / App Store** — создать 4 subscription SKU с теми же id.
3. **APK:** `npm run mobile:apk:release`

## Тесты

`webapp`: `npx tsx --test src/lib/billing/mobile-store-catalog.test.ts src/lib/readings/reading-access-catalog.test.ts`