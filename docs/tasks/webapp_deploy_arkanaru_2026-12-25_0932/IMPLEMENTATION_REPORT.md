# Implementation Report

## Сделано

- Подготовлены артефакты деплоя: `scripts/deploy/arkanaru/*` (bootstrap, nginx, systemd, release с Docker-fallback для Prisma).
- На VPS: установлены nginx, PostgreSQL 16, Docker, Node 22, swap 2G.
- Развёрнуты `/opt/arcana` (webapp + prisma), production `.env.local` (без dev-login).
- Создана БД PostgreSQL `arcana`.

## Не завершено (нужно один раз на сервере)

Сборка оборвалась на `prisma generate`. Запустить (с ПК):

```cmd
scp scripts\deploy\arkanaru\release.sh arkanaru:/tmp/release.sh
ssh arkanaru bash -lc "cd /opt/arcana/webapp && export PATH=$PWD/node_modules/.bin:$PATH && npm ci --ignore-scripts --include=dev && docker run --rm -v /opt/arcana:/app -w /app/webapp node:22-bookworm-slim bash -lc 'npm i --no-save prisma@6.19.3 @prisma/client@6.19.3 && npx prisma generate --schema ../prisma/schema.prisma' && npm run db:push && NODE_ENV=production npm run build && cp /opt/arcana/scripts/deploy/arkanaru/arcana-web.service /etc/systemd/system/ && systemctl daemon-reload && systemctl enable --now arcana-web && cp /opt/arcana/scripts/deploy/arkanaru/nginx-arcana.conf /etc/nginx/sites-available/arcana && ln -sf /etc/nginx/sites-available/arcana /etc/nginx/sites-enabled/arcana && rm -f /etc/nginx/sites-enabled/default && nginx -t && systemctl reload nginx"
```

Проверка: `curl http://185.77.136.89/api/health`

## Рекомендации

- Добавить `OPENAI_API_KEY` в `/opt/arcana/webapp/.env.local` на сервере.
- Поднять домен + certbot, обновить `AUTH_*` / Google redirect URIs.
- Обновить Node на VPS до ≥22.13 (warning eslint-visitor-keys).