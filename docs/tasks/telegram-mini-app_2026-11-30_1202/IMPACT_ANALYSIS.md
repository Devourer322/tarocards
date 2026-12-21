# IMPACT_ANALYSIS — Telegram Mini App

## Затронутые подсистемы

| Область | Изменение | Риск регрессии |
|---------|-----------|----------------|
| `src/auth.ts` | Новая ветка jwt/session | Средний — затронуты все залогиненные |
| `src/lib/db/users.ts` | Новая функция create/find | Низкий при изоляции |
| Layout / providers | Новый wrapper | Низкий для веб вне TG |
| UI входа | Условный рендер Google vs TG | Низкий |
| Middleware / CORS | Возможны заголовки для iframe | Средний на prod |
| Prisma | Скорее без миграции (поле уже есть) | Минимальный |
| SEO / SSG `/` | Без изменений для краулеров | Минимальный |

## Поведение для существующих пользователей

- **Только Google:** без изменений, `telegramId` остаётся `null`
- **Новый из Telegram:** новая запись `User` с `telegramId`, без `googleId`
- **Дубликаты:** один человек с Google и с Telegram получит **две записи** до merge-фичи — учитывать в лимите `availablePractice`

## API и AI-практики

Если маршруты опираются на `session.user.id` — совместимы после унификации JWT.

Проверить:

- Server Actions / Route Handlers с `auth()`
- Rate limits по user id (если появятся)

## Безопасность

- **initData** нельзя доверять на клиенте
- **Bot token** только server-side
- Replay: ограничить `auth_date`
- CSRF: для POST login — стандартные меры NextAuth

## Производительность

Валидация HMAC на каждый login — дёшево. Постоянная проверка на каждый request **не нужна** при JWT.

## Тестирование

| Сценарий | Как |
|----------|-----|
| Валидный initData | Unit + staging bot |
| Истёкший auth_date | Unit |
| Обычный браузер | Google как сейчас |
| TMA | Ручной чеклист Telegram |

Playwright не эмулирует Telegram WebView полноценно — не считать единственным gate для TMA.