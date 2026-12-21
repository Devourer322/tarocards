# WAVE 5 — отчёт (Cutover)

**Date:** 2026-12-08

## Выполнено

| # | Артефакт |
|---|----------|
| 5.1 | `sitemap.xml`, `robots.txt`, `lib/seo/site.ts` |
| 5.2 | `DEPLOY_CUTOVER.md` |
| 5.3 | `docs/legacy/LEGACY_APP.md` |
| 5.4 | `implemented-readings.ts` (19 id), `migration-smoke.spec.ts`, `npm run test:smoke` |
| 5.5 | `INDEX.md`, `MASTER_REFERENCE.md`, `CYCLE_REGISTRY.md` |

## Проверка

```cmd
cd /d d:\arcana\webapp
npm run build
npx playwright install chromium
npm run test:smoke
```

Проверено: sitemap, robots, `/api/health` — OK.

**Picker smoke:** событие `arcana:e2e-open-picker` (см. `lib/e2e/practice-picker-event.ts`). Get Started у гостя — отдельный тест на `#auth-modal-title`.

Локально у вас после фикса: `npm run build && npm run test:smoke` — ожидается **7/7** (auth-тест активен, если в `.env.local` есть `AUTH_SECRET`).

## Волна 6 (optional)

Next 16 / merge repo — только после стабильного prod cutover (`SOLUTION_PLAN.md`).