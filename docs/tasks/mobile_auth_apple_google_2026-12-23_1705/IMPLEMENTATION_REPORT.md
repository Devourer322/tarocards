# Implementation: Google OAuth credentials

**Дата:** 2026-12-23

## Подключено

| Client | ID (суффикс) | Env |
|--------|----------------|-----|
| Web | `…btjo5b99otcligj19prq1j961dsd6b7o` | `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`, `GOOGLE_WEB_CLIENT_ID` |
| Android | `…guhf62d97jkvuh24shv0j660brp8ooqn` | `AUTH_GOOGLE_ANDROID_CLIENT_ID` |

JSON из Console не в git; только `webapp/.env.local` и `mobile/.env`.

## Исправлено

Старый `AUTH_GOOGLE_ID` был ошибочным (фрагмент `AUTH_SECRET`).

## Проверка

1. Перезапуск `npm run dev`.
2. После смены `mobile/.env` — пересборка debug APK.
3. Профиль → Google → `POST /api/mobile/auth/google` 200.