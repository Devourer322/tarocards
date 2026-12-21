# Авторизация Google (Auth.js)

## Симптом

Браузер: *Server error / There is a problem with the server configuration.*

Лог dev-сервера:

```text
[auth][error] MissingSecret: Please define a `secret`.
GET /api/auth/providers 500
```

## Причина

В корне проекта **нет** `.env.local` (или пустые значения). Auth.js v5 требует минимум:

| Переменная | Назначение |
|------------|------------|
| `AUTH_SECRET` | Подпись JWT-сессии |
| `AUTH_GOOGLE_ID` | OAuth Client ID |
| `AUTH_GOOGLE_SECRET` | OAuth Client Secret |
| `DATABASE_URL` | PostgreSQL для `findOrCreateGoogleUser` |

Провайдер Google в `src/auth.ts` без `AUTH_GOOGLE_*` тоже не заработает.

## Локальная настройка

1. Скопировать шаблон `docs/env.local.template` → **`webapp/.env.local`**. Подробно: [google-oauth-local.md](./google-oauth-local.md).
2. `AUTH_SECRET`: `openssl rand -base64 32` (или любой длинный случайный секрет).
3. [Google Cloud Console](https://console.cloud.google.com/) → OAuth 2.0 → тип **Web**:
   - Authorized JavaScript origins: `http://localhost:3000`
   - Redirect URI: `http://localhost:3000/api/auth/callback/google`
4. Поднять PostgreSQL и выставить `DATABASE_URL`, затем `npm run db:push`.
5. Перезапустить `npm run dev` (Next читает env только при старте).

## Проверка

- `GET http://localhost:3000/api/auth/providers` → 200 и JSON с `google`.
- Вход через UI → редирект на Google, не на `/api/auth/error`.