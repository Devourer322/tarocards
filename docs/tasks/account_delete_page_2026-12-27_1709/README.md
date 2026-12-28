# Страница запроса удаления данных (webapp)

**Создано:** 2026-12-27 17:09  
**URL:** `/account/delete`  
**Play Console:** Delete account URL → `https://arkanataro.duckdns.org/account/delete`

## Сделано

- Статическая страница с RU/EN через `useI18n` (`webapp/src/i18n/legal/delete-account.ts`).
- Ссылка в футере: «Удаление аккаунта и данных» / «Delete account & data».
- `NEXT_PUBLIC_SUPPORT_EMAIL` → mailto и блок контактов.
- Sitemap: `/account/delete`.

## После деплоя

1. В prod `.env.local`: `NEXT_PUBLIC_SUPPORT_EMAIL=...`
2. Проверить страницу и mailto в браузере.
3. В Google Play Data safety вставить URL удаления.

## Вне скоупа

- Автоматическое удаление по API / кнопка в профиле.
- Остальные legal-страницы (privacy, terms) — по-прежнему `#`.