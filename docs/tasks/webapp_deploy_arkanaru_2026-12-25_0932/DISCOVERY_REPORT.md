# Discovery: деплой webapp на arkanaru

## Сервер (состояние на 2026-12-25)

| Параметр | Значение |
|----------|----------|
| RAM | ~1 GB + 2 GB swap (добавлен) |
| OS | Ubuntu 24.04 |
| Код | `/opt/arcana` (из `git archive` + deploy-скрипты) |
| Node | v22.12.0 (tarball `/usr/local`) |
| PostgreSQL 16 | пользователь/БД `arcana`, `127.0.0.1:5432` |
| nginx | установлен, пока отдаёт **дефолтную** страницу (прокси arcana не включён) |
| Приложение | **не запущено** — сборка не завершена |

## Блокер

`prisma generate` на VPS **зависает** при загрузке engine (несколько параллельных процессов после повторных release).  
`npm ci` с `NODE_ENV=production` ставит только 81 пакет — **без devDependencies** (нет CLI Prisma).

## Обход

1. `npm ci --ignore-scripts --include=dev`
2. `prisma generate` в **Docker** `node:22-bookworm-slim` с volume `/opt/arcana` (Linux engines)
3. `npm run db:push`, `next build`, `systemd` + nginx

Скрипты: `scripts/deploy/arkanaru/` (в репозитории после коммита).

## Prod env

- `AUTH_URL` / `NEXT_PUBLIC_SITE_URL` → `http://185.77.136.89`
- dev-login снят с серверного `.env.local`
- `OPENAI_API_KEY` в загруженном `.env.local` **не было** — AI на проде не заработает без доп. строки

## Домен

Для Google OAuth нужны HTTPS + домен в Console; IP-only — ограниченно.