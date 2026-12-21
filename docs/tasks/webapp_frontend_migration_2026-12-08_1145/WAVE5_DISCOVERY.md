# WAVE 5 — Discovery (Cutover)

**Date:** 2026-12-08

## Задачи SOLUTION_PLAN

| # | Задача | Подход |
|---|--------|--------|
| 5.1 | SEO | `webapp/src/app/sitemap.ts`, `robots.ts`, `lib/seo/site.ts` |
| 5.2 | Prod redirect | Деплой только `webapp/`; legacy не публикуется ([DEPLOY_CUTOVER.md](./DEPLOY_CUTOVER.md)) |
| 5.3 | Архив legacy | `docs/legacy/LEGACY_APP.md` (код `src/` пока в репо) |
| 5.4 | Playwright smoke | `tests/e2e/migration-smoke.spec.ts`, `npm run test:smoke` |
| 5.5 | INDEX / MASTER / CYCLE | обновлены в корне |

## Gate

- `npm run build` в webapp
- `npm run test:smoke` (после build; auth-тест опционален без `AUTH_SECRET`)