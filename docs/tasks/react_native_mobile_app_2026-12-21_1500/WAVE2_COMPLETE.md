# W2 — 19 практик (mobile)

**Date:** 2026-12-21

## Backend

| Endpoint | Назначение |
|----------|------------|
| `POST /api/readings/context` | Серверная сборка `context` + `resultExtras` (колода, руны, расклады) |
| `GET /api/astrology/birth-cities` | Список городов для `astro-natal` |

Реализация: `webapp/src/lib/readings/build-reading-context.ts`

## Mobile

- `IMPLEMENTED_READING_IDS` — синхрон с webapp
- `PRACTICE_CATALOG` — формы ввода по типу практики
- Единый `PracticeScreen`: context → generate → save
- `HomeScreen` — 4 категории, 19 пунктов

## Поток

```mermaid
sequenceDiagram
  participant App as PracticeScreen
  participant Ctx as /api/readings/context
  participant Gen as /api/readings/generate
  participant Pr as /api/practices

  App->>Ctx: readingId + input
  Ctx-->>App: context + resultExtras
  App->>Gen: context + locale ru
  Gen-->>App: text
  App->>Pr: practiceId + result
```

## Не в W2 (план)

- W3 `shared-i18n`
- W4 push
- W5 Store / iOS CI