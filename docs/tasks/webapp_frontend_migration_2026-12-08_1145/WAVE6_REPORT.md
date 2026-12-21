# WAVE 6 — отчёт (консолидация)

**Date:** 2026-12-08

## Решение

**Не** объединяем `webapp` → `src/`. Выравниваем стек в `webapp` и корневые npm-скрипты.

## Сделано

| # | Изменение |
|---|-----------|
| 1 | Корень `package.json`: `dev` / `build` / `start` / `test:smoke` → `webapp`; `dev:legacy` для `src/` |
| 2 | `webapp`: Next **16.2.10**, Tailwind **4**, `@tailwindcss/postcss` |
| 3 | `globals.css`: `@import "tailwindcss"` + `@config` на `tailwind.config.ts` |
| 4 | [README.md](../../../../README.md) (корень), INDEX / MASTER_REFERENCE |

## Gate

```cmd
cd /d d:\arcana\webapp
npm run build
```

**Результат:** сборка OK (Next 16.2.10, Turbopack).

## Дальше (не блокер)

- Перенести тему из `tailwind.config.ts` в `@theme` и убрать `@config`
- Удалить `src/` после периода наблюдения в prod