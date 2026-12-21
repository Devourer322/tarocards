# Legacy Next.js app (`src/`, пакет `app`)

**Статус:** заморожен после cutover (волна 5, 2026-12-08).

## Каноническое приложение

Продакшен и локальная разработка продукта — **`webapp/`** (пакет `web`):

- UI (лендинг + 19 практик)
- API Route Handlers `/api/*`
- Prisma: `prisma/schema.prisma` в корне репозитория

## Зачем оставлен `src/`

- Справочник при сравнении поведения до cutover
- Временный fallback, пока не удалят дубли в CI/deploy

## Не использовать для новых фич

Новый код — только в `webapp/`. При расхождении приоритет у `webapp` и `docs/tasks/webapp_frontend_migration_2026-12-08_1145/`.

## Локальный запуск legacy (не рекомендуется)

```cmd
cd /d d:\arcana
npm install
npm run dev
```

Отдельный порт не нужен, если работаете только с `webapp`.