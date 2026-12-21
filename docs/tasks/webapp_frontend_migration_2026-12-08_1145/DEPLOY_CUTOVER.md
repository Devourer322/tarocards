# Deploy cutover — webapp как единственный origin

## Prod

1. Собрать и запускать **только** `d:\arcana\webapp`:
   - `npm ci && npm run build && npm run start`
2. Переменные окружения на хосте: `docs/env.local.template` (см. `webapp/README.md`).
3. `AUTH_URL` и `NEXT_PUBLIC_SITE_URL` = публичный HTTPS origin (без расхождения порта/path).

## Legacy `app` (корневой `src/`)

Не деплоить параллельно с `webapp` на том же домене. См. `docs/legacy/LEGACY_APP.md`.

## Откат

Переключить деплой обратно на предыдущий артефакт `webapp`; БД общая (Prisma), откат UI не требует миграций схемы.