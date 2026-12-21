# WAVE 6 — Discovery (консолидация репо)

**Date:** 2026-12-08

## Варианты из SOLUTION_PLAN

| Вариант | Решение |
|---------|---------|
| Merge `webapp` → `src/` | **Отклонён** — cutover уже закрепил `webapp` как canonical (волна 5) |
| Next 16 + Tailwind 4 в `webapp` | **Принят** — паритет с версиями legacy-пакета без переноса папок |

## Текущий разрыв

| | `webapp` (prod) | корень `app` (legacy) |
|--|-----------------|----------------------|
| Next | 15.5.9 | 16.2.10 |
| Tailwind | 3.4 | 4 |
| React | 19.0 | 19.2.4 |

## Риски

- TW4: миграция `globals.css` + PostCSS; сохраняем `tailwind.config.ts` через `@config` на первом шаге
- Два `package-lock.json` — корневые скрипты делегируют в `webapp/` (основной lockfile остаётся в `webapp`)

## Шаги реализации

1. Корень: `npm run dev|build|start` → `webapp`
2. `webapp`: Next 16.2.10, React 19.2.4, Tailwind 4 + `@tailwindcss/postcss`
3. `npm run build` + `npm run test:smoke`