# web — Arcana landing (design clone of aitarot.pro)

Клон визуала главной страницы [aitarot.pro](https://www.aitarot.pro/) на Next.js.

## Ассеты

Изображения лежат в `public/assets/`. Повторная загрузка с оригинального CDN:

```bash
npm run assets:sync
```

## Запуск (единый Next.js: UI + API)

1. Скопируйте **заполненный** корневой `.env.local` в `webapp/.env.local` (шаблон без секретов — только заготовка):  
   `DATABASE_URL`, `AUTH_SECRET`, `AUTH_GOOGLE_*`, `AUTH_URL=http://localhost:3000`, `OPENAI_API_KEY`, опционально Telegram.
2. Один терминал:

```bash
cd d:\arcana\webapp
npm install
npm run dev
```

Откройте URL из вывода `next dev` (обычно http://localhost:3000) — маршруты `/api/*` в том же процессе.

### Частые проблемы dev

| Симптом | Причина | Действие |
|---------|---------|----------|
| `MissingSecret`, `AUTH_GOOGLE_*` в логе | Скопирован пустой `docs/env.local.template` | Заполните `webapp/.env.local`: `AUTH_SECRET` (случайная строка 32+ символа), `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`, `DATABASE_URL`, `OPENAI_API_KEY` |
| `P1012 Environment variable not found: DATABASE_URL` при `db:push` | Старый вызов `prisma` без `.env.local` | Обновите репозиторий и снова `npm run db:push` (скрипт `scripts/prisma-env.mjs`). `DATABASE_URL` должен быть в `webapp/.env.local` |
| Контейнер **arcana-postgres** в Docker Running, но Prisma `Authentication failed` | Старый том с другим паролем **или** на :5432 отвечает не контейнер (локальный PostgreSQL Windows) **или** dev не перезапускали после смены `DATABASE_URL` | `GET /api/health` → поле `databaseHint`. Полный стоп `npm run dev` и снова запуск. При необходимости: `docker compose down -v`, `docker compose up -d postgres`, `npm run db:push` |
| Next на **:3001** (`Port 3000 is in use`) | Другой процесс на 3000 | Остановите PID из сообщения **или** в `.env.local`: `AUTH_URL=http://localhost:3001` и `NEXT_PUBLIC_SITE_URL=http://localhost:3001`, перезапуск `npm run dev` |
| `Failed to proxy http://localhost:3001/api/...` | Старый dev-кэш с rewrites (волна 0) | `npm run clean`, убедитесь что в `.env.local` **нет** `BACKEND_URL`, снова `npm run dev`. В `next.config.ts` rewrites быть не должно |
| Несколько lockfile / workspace root | Корень `d:\arcana` + `webapp` | В `next.config.ts` заданы `outputFileTracingRoot` и `turbopack.root` на каталог `webapp` |
| Вставка вывода терминала в cmd | Строки лога выполняются как команды | Вводите только команды (`npm run dev`), не копируйте баннер Windows/npm |

## Smoke (миграция, 19 практик)

```bash
npm run build
npm run test:smoke
```

Picker в smoke открывается событием `arcana:e2e-open-picker` (без OAuth). Get Started у гостя ведёт на модалку входа — отдельный кейс в тестах. Для `next start` в `.env.local` должен быть `AUTH_SECRET`.

## Visual regression (по плану M7)

```bash
npm run build
npm run test:visual
```

Подробнее: `../docs/tasks/aitarot-pro-clone_2026-11-30_1634/PLAYWRIGHT_VALIDATION.md`

## Сборка

```bash
npm run build
npm start
```

Документация M7: `../docs/tasks/aitarot-pro-clone_2026-11-30_1634/`