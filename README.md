# arcana

Каноническое приложение — **`webapp/`** (UI, API, Prisma). Навигация: [INDEX.md](./INDEX.md).

## Быстрый старт

```cmd
cd /d d:\arcana\webapp
copy ..\docs\env.local.template .env.local
```

Заполните секреты в `webapp\.env.local`, поднимите БД и примените схему:

```cmd
cd /d d:\arcana
docker compose up -d postgres
cd webapp
npm run db:push
cd ..
npm run dev
```

Или из `webapp`: `npm run dev`.

## Скрипты корня

| Скрипт | Назначение |
|--------|------------|
| `npm run dev` | Next dev в `webapp` |
| `npm run build` / `start` | Продакшен-сборка `webapp` |
| `npm run test:smoke` | Playwright smoke |
| `npm run db:up` | Docker PostgreSQL (`docker-compose.yml`) |
| `npm run dev:legacy` | Старый UI в `src/` (не развивать) |

Подробнее: [webapp/README.md](./webapp/README.md), [docs/legacy/LEGACY_APP.md](./docs/legacy/LEGACY_APP.md).

## GitHub и превью на Pages

Перед push проверьте, что в коммит не попадают `.env.local`, `node_modules`, `.m7/`. См. корневой [`.gitignore`](./.gitignore).

Статический превью-сайт (лендинг + каталоги, **без API**): [docs/github-pages.md](./docs/github-pages.md). После push в `main` включите **Settings → Pages → GitHub Actions**.