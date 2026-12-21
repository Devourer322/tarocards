# DISCOVERY_REPORT — Telegram Mini App

**Дата:** 2026-11-30  
**Цель:** выяснить, есть ли в arcana логика Telegram Mini App, и зафиксировать базу для интеграции.

## Что искали

- SDK: `@twa-dev/sdk`, `telegram-web-app`, скрипт `telegram.org/js/telegram-web-app.js`
- Валидация `initData` на сервере
- Провайдер NextAuth для Telegram
- Bot API / webhook маршруты
- Env: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_WEBAPP_URL`
- Документация в `docs/`

## Результаты поиска (исходники `src/`, `prisma/`, `package.json`)

### Есть (заготовка под пользователя Telegram)

| Место | Что сделано |
|-------|-------------|
| `prisma/schema.prisma` | `User.telegramId` — уникальное nullable поле |
| `src/auth.ts` | При Google-логине в JWT/сессию копируется `telegramId` из БД |
| `src/lib/db/users.ts` | `PublicUser.telegramId`, маппинг; создание только через `findOrCreateGoogleUser` |
| `src/types/next-auth.d.ts`, `UserProvider.tsx` | Типы и клиентский контекст |

**Вывод:** схема данных и сессия **готовы хранить** `telegramId`, но **нигде не заполняются** при входе из Telegram.

### Нет (Mini App как продукт)

- Зависимостей Telegram в `package.json`
- Компонентов/хуков `useTelegramWebApp`, layout для iframe WebView
- API `POST /api/auth/telegram` или проверки HMAC `initData`
- Credentials-провайдера NextAuth под Telegram
- `findOrCreateTelegramUser` (аналог Google)
- Переменных Telegram в `.env.example`
- Упоминаний в `docs/` и `INDEX.md`

## Текущий auth-поток

```
Браузер → Google OAuth → findOrCreateGoogleUser → JWT (userId, googleId, telegramId=null)
```

Telegram Mini App ожидает:

```
Telegram client → WebApp URL → initData → серверная валидация → сессия приложения
```

Разрыв между двумя потоками **полный** — нужна отдельная вертикаль auth + UX.

## Заинтересованные файлы (точки расширения)

- `src/auth.ts` — callbacks, возможен custom Credentials после валидации initData
- `src/lib/db/users.ts` — новая `findOrCreateTelegramUser`, merge с Google по email (если появится)
- `src/app/layout.tsx` / корневой client wrapper — подключение WebApp API, `viewport`, safe area
- `middleware.ts` (если есть) — распознавание контекста TMA vs обычный веб
- `docs/features/auth-environment.md` — дополнить env и BotFather

## Решение discovery

**Логики Telegram Mini App в приложении нет.** Есть только **персистентное поле** `telegramId`, вероятно заложенное «на будущее». Для запуска в TMA нужен **полный контур**: BotFather → HTTPS URL → клиент SDK → серверная auth → связывание с существующим `User`.

## Метрики успеха (для следующих фаз)

- Пользователь открывает бота → Mini App → авторизован без Google
- `telegramId` записан в БД, сессия NextAuth совместима с текущими CSR-страницами (`/profile`, `/history`, …)
- Google-пользователь и Telegram-пользователь не дублируются без явной политики merge