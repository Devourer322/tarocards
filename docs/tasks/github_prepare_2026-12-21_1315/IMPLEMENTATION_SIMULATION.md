# IMPLEMENTATION_SIMULATION

## CI (push main)

1. checkout → setup-node → `cd webapp && npm ci`
2. env: `GITHUB_PAGES=true`, `NEXT_PUBLIC_BASE_PATH=/arcana`, `NEXT_PUBLIC_SITE_URL=...`
3. `build-static-pages.mjs`: api → `__api_disabled_for_export`, prisma generate, `next build`
4. restore api, upload `webapp/out`, deploy-pages

## Локальный разработчик перед push

1. Убедиться, что нет трекнутых `.env*`, `node_modules`, zip в `docs/tasks/`.
2. Опционально локально `build:pages` и проверить `out/`.

## Публикация на GitHub (ручные шаги пользователя)

1. `git init` / remote / push (без секретов).
2. Settings → Pages → Source: GitHub Actions.
3. Открыть URL из окружения `github-pages` после первого успешного run.