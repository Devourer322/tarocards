# SOLUTION_PLAN

1. Расширить корневой `.gitignore` под монорепо и локальные артефакты M7/Playwright.
2. Добавить `webapp/scripts/build-static-pages.mjs` — временно переименовать `src/app/api`.
3. В `next.config.ts` — ветка `output: "export"` + `basePath` при `GITHUB_PAGES=true`.
4. Workflow GitHub Actions: `npm ci` в `webapp`, `npm run build:pages`, deploy `webapp/out`.
5. Документация: `docs/github-pages.md`, задача в `docs/tasks/github_prepare_2026-12-21_1315/`.
6. Исправить дубли скриптов в корневом `package.json`.