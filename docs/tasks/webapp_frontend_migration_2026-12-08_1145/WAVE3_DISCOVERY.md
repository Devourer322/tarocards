# WAVE 3 — Discovery (Numerology + Runes)

**Date:** 2026-12-08

## Scope

| Practice | readingIds | Legacy UI | webapp lib |
|----------|------------|-----------|------------|
| Numerology | num-daily … num-compatibility (5) | `src/components/numerology/*` | `webapp/src/lib/numerology/*` ✅ |
| Runes | rune-daily, rune-three, rune-question (3) | `src/components/runes/*` | `webapp/src/lib/runes/*` ✅ |

## Паттерн интеграции

Как волна 2: `HomeTarotOrchestrator` + `registerDirectReadingHandler` + `PracticePickerModal` + `usePersistPractice` + `/api/readings/generate`.

## Прогресс

- [x] Скопированы 5 компонентов numerology в `webapp/src/components/numerology/`
- [x] Orchestrator: маршрутизация `num-*`
- [x] Runes: копия компонентов + orchestrator
- [x] History: summary для num/runes (паритет legacy)
- [x] MysticCatalog: CTA «Start reading» на `/numerology`, `/runes`

## Gate волны 3

8/8 практик: формы → AI → POST `/api/practices` → история.