# Миграция функционала arcana → webapp

**Task ID (M7):** `cycle_-arcana-webapp-auth-_408333`  
**Создано:** 2026-12-08 11:45  
**Статус:** миграция **0–6** завершена; `webapp` — Next 16 + TW4, корневой `npm run dev` → webapp

## Суть

Перенести рабочий продукт из корневого Next-приложения (`src/`, пакет `app`) на новый фронтенд в `webapp/` (пакет `web`, визуал aitarot-стиля), сохранив API, auth, AI-расклады и историю.

## Артефакты M7

| # | Файл |
|---|------|
| 1 | [INTAKE.md](./INTAKE.md) |
| 2 | [DISCOVERY_REPORT.md](./DISCOVERY_REPORT.md) |
| 3 | [ARCHITECTURE_CONTEXT.md](./ARCHITECTURE_CONTEXT.md) |
| 4 | [SOLUTION_PLAN.md](./SOLUTION_PLAN.md) |
| 5 | [IMPACT_ANALYSIS.md](./IMPACT_ANALYSIS.md) |
| 6 | [IMPLEMENTATION_SIMULATION.md](./IMPLEMENTATION_SIMULATION.md) |
| 7 | [RISK_MITIGATION.md](./RISK_MITIGATION.md) |
| 8 | [IMPLEMENTATION_REPORT.md](./IMPLEMENTATION_REPORT.md) |

## Рекомендуемая целевая схема (кратко)

- **Backend + UI** в `webapp/` (Route Handlers `/api/*`, Prisma schema в корне).
- См. [DECISIONS.md](./DECISIONS.md), [WAVE2_REPORT.md](./WAVE2_REPORT.md).
- Доменная логика колод/чисел — в shared-пакет `packages/core` (новый), без дублирования AI на клиенте.

## Принятые решения

См. [DECISIONS.md](./DECISIONS.md) — i18n RU/EN, единый origin для API.

## Волна 0

[WAVE0_REPORT.md](./WAVE0_REPORT.md) — платформа (proxy, API client, auth/i18n, tarot assets).

## Волна 1

[WAVE1_REPORT.md](./WAVE1_REPORT.md)

## Волны 2–4

[WAVE2_REPORT.md](./WAVE2_REPORT.md) · [WAVE3_REPORT.md](./WAVE3_REPORT.md) · [WAVE4_REPORT.md](./WAVE4_REPORT.md)

## Волна 5

[WAVE5_REPORT.md](./WAVE5_REPORT.md) · [DEPLOY_CUTOVER.md](./DEPLOY_CUTOVER.md) · [LOCAL_DEV_CHECKLIST.md](./LOCAL_DEV_CHECKLIST.md)

## Волна 6

[WAVE6_REPORT.md](./WAVE6_REPORT.md)

## После миграции

Наблюдение prod → удаление legacy `src/` (по [LEGACY_APP.md](../../legacy/LEGACY_APP.md)).