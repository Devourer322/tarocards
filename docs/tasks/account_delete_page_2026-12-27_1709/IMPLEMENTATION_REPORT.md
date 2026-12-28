# Implementation report

## Маршрут

`webapp/src/app/account/delete/page.tsx` — `force-static`, canonical `/account/delete`.

## i18n

`webapp/src/i18n/legal/delete-account.ts` + ключ `messages.deleteAccountPage` (RU/EN).

## Контакт

`NEXT_PUBLIC_SUPPORT_EMAIL` → `getPublicSupportEmail()`, mailto с темой письма.

## Футер

Шестой пункт legal → `/account/delete` (`FOOTER_LEGAL_LINK_HREFS`).

## Проверка

1. Локально: `http://localhost:3000/account/delete`
2. Prod после деплоя: `https://arkanataro.duckdns.org/account/delete`
3. Google Play → Data safety → Delete account URL