# WAVE 2 + API consolidation — отчёт

**Date:** 2026-12-08

## API в одном Next (`webapp`)

- Скопированы: `src/app/api/**`, `src/auth.ts`, `src/lib/{db,auth,ai,astrology,numerology,runes,telegram,practices}`, таро-компоненты, hooks.
- Удалён proxy `BACKEND_URL` из `next.config.ts`.
- `package.json`: `@prisma/client`, `openai`, `prisma`, schema `../prisma/schema.prisma`.

**Запуск:** только `cd webapp && npm run dev` (`.env.local` с секретами).

## Волна 2 (таро)

| Компонент | Статус |
|-----------|--------|
| DailyCardReading | ✅ |
| ThreeCardReading | ✅ |
| YesNoReading | ✅ |
| RelationshipReading | ✅ |
| CelticCrossReading | ✅ |
| PracticePickerModal | ✅ |
| HomeTarotOrchestrator | ✅ |
| ReadingsSection → кнопки с `readingId` | ✅ (маппинг core slug) |
| Header Get Started | ✅ |

## Сборка

`cd webapp && npm run build` — **OK** (Prisma: `client_webapp` в `schema.prisma` для типов `@prisma/client` в webapp).

## Gate

Локально: один `npm run dev` + `.env.local` → вход → расклад → AI → POST `/api/practices` → `/history`.

## Legacy корень `app/`

Остаётся до cutover (волна 5); источник истины для нового продукта — **webapp**.