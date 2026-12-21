# ARCHITECTURE_CONTEXT — Telegram Mini App

## Стек arcana (релевантное)

- **Next.js 16** (App Router), React 19, TypeScript
- **NextAuth v5** (`src/auth.ts`), JWT session, единственный провайдер: Google
- **Prisma + PostgreSQL**, модель `User` с `googleId` и `telegramId`
- **Рендеринг:** SSG на `/`, CSR на защищённых зонах (см. `INDEX.md`)

## Модель пользователя

```prisma
model User {
  googleId   String? @unique
  telegramId String? @unique @map("telegram_id")
  // ...
}
```

Оба внешних ID опциональны и уникальны — допускается пользователь только с `telegramId` или только с `googleId`, теоретически оба после merge.

## Как Mini App встраивается в Telegram (внешний контур)

```mermaid
flowchart LR
  Bot[Telegram Bot] --> Menu[Menu / WebApp button]
  Menu --> TMA[Mini App URL HTTPS]
  TMA --> Next[Next.js arcana]
  Next --> API[Validate initData]
  API --> DB[(PostgreSQL)]
```

Telegram передаёт в WebView:

- `window.Telegram.WebApp.initData` (строка для HMAC на сервере)
- `initDataUnsafe` (только UI, не для доверия)
- Theme, viewport, `BackButton`, `MainButton`

## Целевая внутренняя архитектура (план)

| Слой | Ответственность |
|------|-----------------|
| **Client** | Детект `Telegram.WebApp`, тема, expand, отправка `initData` на login |
| **API** | `POST /api/auth/telegram` или Credentials signIn с проверкой подписи bot token |
| **DB** | `findOrCreateTelegramUser({ telegramId, firstName, username, photoUrl })` |
| **Session** | Тот же JWT shape, что после Google (`userId`, `telegramId`, …) |
| **Bot** | @BotFather: domain, menu button URL; опционально webhook для уведомлений (не MVP) |

## Интеграция с существующим Google auth

Варианты (выбор в SOLUTION_PLAN):

1. **Параллельные аккаунты** — два способа входа, merge вручную позже
2. **Связка по email** — для Telegram обычно email нет, слабый вариант
3. **Явный link flow** — залогинен через Google → settings → «Привязать Telegram» (post-MVP)

Для MVP разумно **(1)**: чистый `findOrCreateTelegramUser` без автоматического merge.

## Деплой

Mini App требует **публичный HTTPS** (не `localhost` без туннеля). `AUTH_URL` / `NEXT_PUBLIC_SITE_URL` должны совпадать с URL в BotFather.

## Зависимости (ожидаемые)

- Сервер: `@telegram-apps/init-data-node` или ручная HMAC-SHA256 по [официальной схеме]
- Клиент: `@twa-dev/sdk` или лёгкая обёртка над `window.Telegram.WebApp`

Версии — проверить через Context7 перед реализацией.