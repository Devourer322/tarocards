# Track C — MVP subset завершён

**Date:** 2026-12-21

## Критерий SOLUTION_PLAN C2

| Экран | Статус |
|-------|--------|
| Login (Google) | ✅ |
| Home — 5 практик MVP | ✅ все активны |
| tarot-daily | ✅ |
| tarot-three | ✅ `/api/readings/generate` |
| tarot-yes-no | ✅ вопрос + generate |
| num-daily | ✅ generate `{}` |
| rune-daily | ✅ generate `{}` |
| History | ✅ |
| Profile | ✅ |

## Реализация mobile

- Единый экран `MvpPracticeScreen` + маршрут `Practice { readingId }`
- `generateReading()` → `POST /api/readings/generate` (locale `ru`)
- Упрощённая колода таро для MVP: `TAROT_DAILY_MVP_CARD_IDS` (синхронизация полной колоды — **W2**)

## Следующая волна по плану

**W2** — все 19 `IMPLEMENTED_READING_IDS`, общая колода/руны на клиенте или catalog API.