# SOLUTION_PLAN — Telegram Mini App

## Цель

Тот же UI arcana открывается внутри Telegram как Mini App; пользователь идентифицируется по `telegramId`, сессия совместима с текущими API и CSR-страницами.

## MVP (рекомендуемый объём)

### 1. Инфраструктура и BotFather

- [ ] Создать бота, получить `TELEGRAM_BOT_TOKEN`
- [ ] Настроить Menu Button / Web App URL на production/staging HTTPS
- [ ] Добавить в `.env.example`: `TELEGRAM_BOT_TOKEN`, при необходимости `NEXT_PUBLIC_TELEGRAM_BOT_USERNAME`

### 2. Серверная аутентификация

- [ ] `src/lib/telegram/validate-init-data.ts` — проверка подписи и `auth_date` (TTL, например 24h)
- [ ] `findOrCreateTelegramUser` в `src/lib/db/users.ts`
- [ ] Маршрут `POST /api/auth/telegram` **или** Credentials provider в `NextAuth` с `signIn('telegram', { initData })`
- [ ] Расширить `jwt`/`session` callbacks: ветка `telegram` (аналог google), заполнение `token.telegramId`

### 3. Клиент

- [ ] `TelegramWebAppProvider` — mount на layout, `WebApp.ready()`, `expand()`, синхронизация CSS variables с `themeParams`
- [ ] При отсутствии NextAuth-сессии в TMA: авто `signIn` с `initData`
- [ ] Скрыть/адаптировать Google-кнопку в TMA (показывать только вне Telegram)

### 4. UX / ограничения WebView

- [ ] Safe area, отключение жестов браузера где мешают
- [ ] Проверить OAuth Google **внутри** TMA — часто ломается; для MVP **только Telegram login** в WebView

### 5. Документация

- [ ] `docs/features/telegram-mini-app.md`
- [ ] Обновить `INDEX.md` (секция Auth)
- [ ] Запись в `CYCLE_REGISTRY.md` после реализации

## Фазы после MVP

- Привязка Telegram к существующему Google-аккаунту
- Платежи Telegram Stars (если монетизация практик)
- Push через бота (напоминания раскладов)

## Порядок реализации (без hotfix)

1. Env + валидация initData (unit-тесты на фикстурах)
2. DB helper + auth callbacks
3. Client provider + условный login UI
4. Staging в BotFather + ручная проверка в Telegram
5. Playwright — только smoke в обычном браузере; TMA — ручной чеклист

## Критерии готовности MVP

- Открытие из бота создаёт/находит пользователя, `telegramId` в БД
- `/profile` и практики работают с сессией как после Google
- Невалидный `initData` → 401, без сессии

## Оценка

| Фаза | Ориентир |
|------|----------|
| Auth + DB | 1–2 дня |
| Client + theme | 0.5–1 день |
| BotFather + staging | 0.5 дня |
| Документация + тесты | 0.5 дня |

Зависит от наличия HTTPS-хостинга и политики merge аккаунтов.