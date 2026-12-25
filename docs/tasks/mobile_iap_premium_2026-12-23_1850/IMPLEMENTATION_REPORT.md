# Implementation report

## Сделано

### Backend (webapp)
- `mobile-store-catalog.ts` — SKU `arcana_*_{monthly,yearly}` → PLUS/PRO.
- `POST /api/mobile/billing/verify` — верификация Google Play / App Store, запись `MobileStorePurchase`, обновление `subscriptionPlan`.
- `GET /api/mobile/billing/catalog` — метаданные для UI.
- Prisma: модель `MobileStorePurchase`, enum `MobileStorePlatform`.
- Dev-режим: `MOBILE_IAP_DEV_VERIFY=true` при `NODE_ENV=development`.

### Mobile
- `PremiumScreen` — период monthly/yearly, карточки Plus/Pro, покупка через `react-native-iap`.
- `lib/billing/iap.ts` — connect, listeners, verify на сервере, `finishTransaction`.
- Навигация `Premium`; профиль и upsell ведут на экран, не на сайт.

## Что выполнить на машине

```cmd
cd /d d:\arcana\webapp
npm run db:push
cd /d d:\arcana\mobile
npm install
cd android && gradlew.bat assembleDebug
```

## Store

Создайте **4 auto-renewable subscriptions** с ID из каталога в Play Console и App Store Connect.

Локально без консоли: в `webapp/.env.local` задайте `MOBILE_IAP_DEV_VERIFY=true` (только dev).

## Проверка

1. Профиль → «Подписка Plus / Pro».
2. Выбор плана → оплата (sandbox / dev verify).
3. `subscriptionPlan` в профиле → PLUS или PRO, премиум-практики открываются.