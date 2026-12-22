# SOLUTION_PLAN — premium access labels

## SSOT

`reading-access-catalog.ts` — правило на каждый `readingId`.

## API

`GET /api/readings/access` → `{ access: Record<readingId, { badge, canStart, blockMessage }> }`  
Учитывает историю `practice` (`max(createdAt)` по `practiceId`) для daily/weekly.

## Mobile

- Список категорий: бейдж под названием.
- Экран практики: бейдж + блокировка «Получить расклад» по `canStart`.
- После успешного save — refresh access.

## Web (частично)

- `evaluateReadingStart` делегирует в каталог.
- `isComplimentaryPractice` — только `free_unlimited`.
- Кельтский крест переведён в `premium_only` (mobile parity с «большинство премиум»).