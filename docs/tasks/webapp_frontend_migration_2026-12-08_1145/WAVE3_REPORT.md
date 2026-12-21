# WAVE 3 — отчёт (Numerology + Runes)

**Date:** 2026-12-08

## Реализовано

| Задача | Статус |
|--------|--------|
| 5× numerology UI | ✅ `webapp/src/components/numerology/` |
| 3× runes UI | ✅ `webapp/src/components/runes/` |
| Orchestrator `num-*`, `rune-*` | ✅ `HomeTarotOrchestrator` |
| Глобальный picker (header, все страницы) | ✅ `AppProviders` + `HomePracticeOrchestrator` |
| CTA на `/numerology`, `/runes` | ✅ `MysticCatalogPracticeCta` |
| История num/runes | ✅ summary (как legacy); визуальный replay только tarot-daily |

## Gate

8/8: picker → практика → AI → POST `/api/practices` → `/history` (summary).

## Dev после `npm install`

1. Заполнить `webapp/.env.local` (не оставлять пустой template): `AUTH_SECRET`, Google OAuth, `DATABASE_URL`, `OPENAI_API_KEY`, `AUTH_URL=http://localhost:3000`.
2. `npm run dev` в `webapp`.

## Следующее

Волна 4 — астрология (6 практик), по `SOLUTION_PLAN.md`.