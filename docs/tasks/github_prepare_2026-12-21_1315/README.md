# Подготовка к GitHub и GitHub Pages

**Создано:** 2026-12-21 13:15  
**M7 session:** `task_подготовка-проекта-arcana-к-gi_8062`

## Результат

| Артефакт | Описание |
|----------|----------|
| [`.gitignore`](../../../.gitignore) | Монорепо: зависимости, сборки, env, M7, Playwright, zip |
| [`docs/github-pages.md`](../../github-pages.md) | Инструкция и ограничения Pages |
| [`.github/workflows/deploy-github-pages.yml`](../../../.github/workflows/deploy-github-pages.yml) | CI: `build:pages` → artifact `webapp/out` |
| [`webapp/scripts/build-static-pages.mjs`](../../../webapp/scripts/build-static-pages.mjs) | Сборка без `src/app/api` |
| [`webapp/next.config.ts`](../../../webapp/next.config.ts) | `output: "export"` при `GITHUB_PAGES=true` |

## Документы цикла M7

1. [DISCOVERY_REPORT.md](./DISCOVERY_REPORT.md)
2. [ARCHITECTURE_CONTEXT.md](./ARCHITECTURE_CONTEXT.md)
3. [SOLUTION_PLAN.md](./SOLUTION_PLAN.md)
4. [IMPACT_ANALYSIS.md](./IMPACT_ANALYSIS.md)
5. [IMPLEMENTATION_SIMULATION.md](./IMPLEMENTATION_SIMULATION.md)
6. [RISK_MITIGATION.md](./RISK_MITIGATION.md)
7. [IMPLEMENTATION_REPORT.md](./IMPLEMENTATION_REPORT.md)