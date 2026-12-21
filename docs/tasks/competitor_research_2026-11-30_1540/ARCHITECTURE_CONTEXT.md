# ARCHITECTURE_CONTEXT — куда ложатся идеи в arcana

**Дата:** 2026-11-30

## Текущая архитектура (релевантное)

```
User → Hero / Practice Picker → Reading UI (CSR)
          ↓
     POST /api/readings/generate | tarot-daily
          ↓
     resolve-reading.ts (OpenAI + доменная логика)
          ↓
     Prisma Practice → /history, /my-readings
```

| Слой | Файлы / маршруты | Роль |
|------|------------------|------|
| Каталог практик | `src/lib/practices.ts`, `src/lib/constants` | ID раскладов, лимиты UI |
| Таро | `src/lib/tarot/*`, `src/components/tarot/*` | Колода, кельтский крест, daily |
| Астрология | `src/lib/astrology/natal-chart` | Расчёт натала для `astro-natal` |
| AI | `src/lib/ai/resolve-reading.ts` | Промпты по `practiceId` |
| Персистенция | `prisma/schema.prisma`, `src/lib/db/practices.ts` | История, типы result payload |
| Auth / рост | `src/auth.ts`, Telegram (см. `docs/features/telegram-mini-app.md`) | Доступ к сохранению |
| SEO | `src/lib/seo/site.ts`, SSG shell | Органика |

## Точки расширения (без переписывания ядра)

1. **Новый `practiceId`** — паттерн уже отработан (22 ID); для синастрии/транзитов — новые ID в `astrology[]` + ветки в `resolve-reading.ts` + result type в `practices/results/astrology.ts`.
2. **Визуализация карты** — новый модуль `src/components/astrology/ChartWheel.tsx` + данные из расширенного `natal-chart` (аспекты, дома). Не обязана идти через OpenAI.
3. **Профили рождения** — новая сущность Prisma `BirthProfile` (userId, label, datetime, place, lat/lon) → переиспользование в астрологии и personal day numerology.
4. **Follow-up чат** — отдельный API `POST /api/readings/[id]/follow-up` с контекстом сохранённого `result`; лимиты через существующий `practiceLimitModal`.
5. **Share / export** — чисто presentation: `src/app/history/[id]` + OG image route или client-side Markdown из stored result.
6. **Склейка практик** — оркестратор «daily briefing»: parallel fetch daily tarot + personal transit snippet + personal day number (новый server helper, один UI виджет).

## Зависимости, которые придётся проверить (Context7 / npm)

- Swiss Ephemeris или обёртка (например `sweph`, `astronomia`) — для транзитов/синастрии на уровне AstroSitus.
- SVG chart: собственная отрисовка vs `@astrodraw/astrochart` (версии сверять при внедрении).

## Не затрагивает архитектуру

- Маркетплейс live-читателей (отдельный продукт, billing, moderation).
- Мобильные native apps (Telegram Mini App уже ближе к каналу дистрибуции).