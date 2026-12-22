# Запуск Telegram Mini App (webapp уже готов)

Канон: [`docs/features/telegram-mini-app.md`](../../features/telegram-mini-app.md) · M7 MVP: [`../telegram-mini-app_2026-11-30_1202/`](../telegram-mini-app_2026-11-30_1202/)

## Суть

Отдельное «приложение» не пишется: **тот же `webapp/`** открывается в WebView Telegram по **HTTPS**. Вход — `initData` → NextAuth provider `telegram`.

## Чеклист

1. **Деплой** с Node + PostgreSQL (не GitHub Pages без API): Vercel/VPS/`next start`.
2. **`webapp/.env.local`**: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_MINI_APP_ENABLED=true`, `NEXT_PUBLIC_TELEGRAM_MINI_APP_ENABLED=true`, плюс `AUTH_SECRET`, `DATABASE_URL`, …
3. **@BotFather**: бот → Menu Button / Web App URL = `https://<ваш-домен>/`
4. **BotFather → Domain**: тот же домен.
5. Проверка: `npm run test:telegram-init-data` · открыть Mini App из бота.

## Локально

`localhost` в Telegram не откроется — туннель (ngrok, Cloudflare Tunnel) на `npm run dev` (порт 3000).