# Discovery

## Текущее состояние

- `User.subscriptionPlan`: FREE | PLUS | PRO (Prisma).
- Доступ к практикам: `GET /api/readings/access`, premium_only на free.
- Mobile: `PremiumUpsellModal` открывал сайт `/#pricing` (Creem/web), **без** native IAP.
- Web billing: `/billing/plus` (Creem), не Store.

## Цель

Страница **Premium** в приложении + Google Play Billing (Android) + StoreKit (iOS) → серверная верификация → обновление `subscriptionPlan`.

## Вне скоупа v1

- Восстановление подписок UI (можно добавить на экране Premium позже).
- Семейный доступ, промокоды, цены в рублях на сторе (цены задаются в консолях).