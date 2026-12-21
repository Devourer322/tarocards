# IMPLEMENTATION_SIMULATION — Telegram Mini App

Пошаговая «прогонка» без коммита кода — выявление неизвестных.

## Сценарий A: первый вход из Telegram

1. Пользователь нажимает Web App в боте.
2. Next.js отдаёт shell; `TelegramWebAppProvider` видит `window.Telegram.WebApp`.
3. `auth()` → нет сессии.
4. Client POST `initData` → сервер HMAC с `TELEGRAM_BOT_TOKEN` → OK.
5. Парсинг user: `id`, `first_name`, `username`, `photo_url`.
6. `findOrCreateTelegramUser` → `User { telegramId: "123", googleId: null }`.
7. NextAuth выдаёт JWT с `userId`, `telegramId`.
8. CSR-страницы читают `UserProvider` — как после Google.

**Вопросы:** username в Telegram может отсутствовать → использовать `first_name` + суффикс (как `generateUniqueUsername`).

## Сценарий B: повторный вход

1. Тот же initData flow или refresh session через существующий cookie.
2. `findUnique({ telegramId })` → update avatar при изменении.

## Сценарий C: атака поддельным initData

1. POST с произвольной строкой → HMAC fail → 401.
2. Старый `auth_date` → 401.

## Сценарий D: пользователь открыл сайт в Chrome

1. Нет `Telegram.WebApp` → provider no-op.
2. Показать Google sign-in — текущее поведение.

## Сценарий E: Google login внутри TMA (антипаттерн)

1. Пользователь жмёт Google в WebView.
2. Возможны редиректы/блокировки cookie.

**Решение MVP:** не показывать Google в TMA; документировать в UI.

## Сценарий F: деплой

1. `AUTH_URL=https://arcana.example`
2. BotFather domain = `arcana.example`
3. Несовпадение домена → WebApp не откроется или initData с другого origin.

## Симуляция файлов (ожидаемые новые)

```
src/lib/telegram/validate-init-data.ts
src/lib/db/users.ts          (+ findOrCreateTelegramUser)
src/app/api/auth/telegram/route.ts   ИЛИ credentials в auth.ts
src/components/telegram/TelegramWebAppProvider.tsx
src/components/auth/SignInButtons.tsx  (refactor)
```

## Открытые вопросы перед кодом

1. Staging URL (ngrok vs постоянный staging)?
2. Нужен ли отдельный route group `(telegram)` для layout?
3. Политика username при кириллице в `first_name`?

Эти пункты — для уточнения с владельцем продукта перед IMPLEMENTATION.