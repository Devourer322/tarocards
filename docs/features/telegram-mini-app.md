# Telegram Mini App

MVP: вход по `initData` в WebView Telegram, сессия NextAuth совместима с Google-flow.

## Env

| Переменная | Где | Назначение |
|------------|-----|------------|
| `TELEGRAM_BOT_TOKEN` | server | Токен бота из @BotFather, проверка HMAC initData |
| `TELEGRAM_MINI_APP_ENABLED` | server | `false` — не регистрировать провайдер `telegram` |
| `TELEGRAM_INIT_DATA_TTL_SEC` | server | TTL `auth_date` (по умолчанию 86400) |
| `NEXT_PUBLIC_TELEGRAM_MINI_APP_ENABLED` | client | `true` — auto-login и UI без Google в TMA |

Шаблоны: `.env.example`, `docs/env.local.template`.

## BotFather

1. Создать бота → сохранить токен в `TELEGRAM_BOT_TOKEN`.
2. **Bot Settings → Menu Button → Configure** (или Web App) → HTTPS URL приложения.
3. **Bot Settings → Domain** — домен production/staging.

Локальный `localhost` в WebView не откроется; для проверки нужен HTTPS (staging/ngrok).

## Поведение

- Сервер: `src/lib/telegram/validate-init-data.ts`, провайдер `telegram` (Credentials) в `src/auth.ts`.
- Клиент: `TelegramWebAppProvider` — `ready()`, `expand()`, тема, auto `signIn('telegram')`.
- В TMA кнопка Google скрыта; OAuth в WebView не используется (см. план MVP).
- Аккаунты Telegram и Google **не сливаются** автоматически.

## Проверка

```bash
npm run test:telegram-init-data
```

Ручной чеклист в Telegram:

1. `NEXT_PUBLIC_TELEGRAM_MINI_APP_ENABLED=true`, токен задан, деплой по HTTPS.
2. Открыть Mini App из бота → сессия, `telegramId` в БД.
3. `/profile` и практика с лимитом — как после Google.
4. Подменённый `initData` → вход не проходит.

## Архитектура задачи

Полный цикл M7: `docs/tasks/telegram-mini-app_2026-11-30_1202/`.