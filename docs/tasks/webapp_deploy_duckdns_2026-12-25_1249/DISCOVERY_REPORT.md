# Discovery: почему деплой «не выполняется»

## Это не «невозможно»

Инфра и код на сервере **уже частично готовы**. Остановка произошла **до** `next build` и запуска `systemd` — поэтому кажется, что «деплой не делается», хотя проблема **узкая и известная**.

## Корневой блокер (P0)

**`prisma generate` на голом VPS зависает** при первой загрузке **query engine** с `binaries.prisma.sh`.

Наблюдения на arkanaru:

- Несколько процессов `node .../prisma generate` и `prisma -v` часами в `ep_poll`, без `.next/`.
- `npm run build` не стартовал (в `package.json` build начинается с prisma generate).
- Локальный Windows-клиент Prisma **не подходит** для Linux runtime — engines должны быть **linux-amd64**.

**Рабочий обход:** `prisma generate` внутри `docker run node:22-bookworm-slim` с mount `/opt/arcana` (уже заложен в `scripts/deploy/arkanaru/release.sh`).

## Вторичные ошибки процесса (P1)

| Ошибка | Эффект |
|--------|--------|
| `npm ci` при `NODE_ENV=production` | ~81 пакет, **нет** `prisma` в devDependencies → `prisma: not found` |
| Повторные release без `kill` зависших `node` | Конкурирующие postinstall/generate |
| Долгие SSH-сессии | Выход **143** / **4294967295** (таймаут/обрыв), скрипт не доходит до nginx/app |
| `apt-get update` на чистом VPS | Первый bootstrap зависал на lock/daily apt (~20+ мин) |

## Что НЕ было блокером сборки

- **Домен** — для `next build` не нужен; нужен для OAuth, cookies, HTTPS в проде.
- **DuckDNS** — достаточно A-записи на `185.77.136.89` до certbot.
- **Репозиторий / Next.js** — локально проект собирается; на сервере не проверяли из-за P0.

## Текущее состояние сервера (ожидаемое)

- `/opt/arcana`, PostgreSQL `arcana`, Node, nginx, Docker, swap.
- Возможны **зомби-процессы** `node`/`prisma` от прошлых попыток — перед релизом: `killall node` или reboot.
- `.env.local` на сервере мог быть с `http://185.77.136.89` — нужно заменить на **https://arkanataro.duckdns.org**.

## Пробелы prod

- `OPENAI_API_KEY` не был в загруженном шаблоне `.env.local`.
- Google Cloud: redirect URI для `https://arkanataro.duckdns.org/api/auth/callback/google` (и при необходимости mobile).

## Критерий «деплой выполнен»

```text
curl -fsS https://arkanataro.duckdns.org/api/health
systemctl is-active arcana-web nginx postgresql
```

## Обновление 2026-12-25 (реализация)

- Сборка и `arcana-web` **успешны** на IP: `http://185.77.136.89/api/health`.
- Блокер HTTPS: DuckDNS указывает на **134.236.156.232**, не на VPS **185.77.136.89**.