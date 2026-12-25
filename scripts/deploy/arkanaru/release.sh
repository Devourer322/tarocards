#!/usr/bin/env bash
# Run on VPS as root after code + .env.local are in /opt/arcana
set -euo pipefail

ROOT=/opt/arcana
PUBLIC_ORIGIN="${PUBLIC_ORIGIN:-https://arkanataro.duckdns.org}"
ENV_FILE="$ROOT/webapp/.env.local"
cd "$ROOT"

if [[ -f "$ENV_FILE" ]]; then
  sed -i "s|^AUTH_URL=.*|AUTH_URL=${PUBLIC_ORIGIN}|" "$ENV_FILE"
  sed -i "s|^NEXT_PUBLIC_SITE_URL=.*|NEXT_PUBLIC_SITE_URL=${PUBLIC_ORIGIN}|" "$ENV_FILE"
  sed -i '/^AUTH_DEV_LOGIN=/d;/^NEXT_PUBLIC_AUTH_DEV_LOGIN=/d' "$ENV_FILE" || true
fi

if systemctl is-active --quiet postgresql 2>/dev/null; then
  echo "Using system PostgreSQL (postgresql.service)"
elif command -v docker >/dev/null 2>&1 && [[ -f "$ROOT/scripts/deploy/arkanaru/docker-compose.prod.yml" ]]; then
  COMPOSE_FILE="$ROOT/scripts/deploy/arkanaru/docker-compose.prod.yml"
  export POSTGRES_PASSWORD="${POSTGRES_PASSWORD:-arcana}"
  docker compose -f "$COMPOSE_FILE" up -d postgres
  export DATABASE_URL="${DATABASE_URL:-postgresql://arcana:${POSTGRES_PASSWORD}@127.0.0.1:5432/arcana}"
else
  echo "Docker skipped; expect system PostgreSQL and DATABASE_URL in .env.local"
fi

cd "$ROOT/webapp"
export PATH="$PWD/node_modules/.bin:$PATH"
npm ci --ignore-scripts --include=dev
# На слабом VPS postinstall Prisma может зависнуть на загрузке engines — fallback через Docker:
if ! timeout 300 prisma generate --schema ../prisma/schema.prisma; then
  docker run --rm -v "$ROOT:/app" -w /app/webapp node:22-bookworm-slim \
    bash -lc 'npm i --no-save prisma@6.19.3 @prisma/client@6.19.3 && npx prisma generate --schema ../prisma/schema.prisma'
fi
npm run db:push
NODE_ENV=production npm run build

cp "$ROOT/scripts/deploy/arkanaru/arcana-web.service" /etc/systemd/system/arcana-web.service
systemctl daemon-reload
systemctl enable arcana-web
systemctl restart arcana-web

cp "$ROOT/scripts/deploy/arkanaru/nginx-arcana.conf" /etc/nginx/sites-available/arcana
ln -sf /etc/nginx/sites-available/arcana /etc/nginx/sites-enabled/arcana
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl enable nginx
systemctl reload nginx

echo "Release done. Check: curl -sS -o /dev/null -w '%{http_code}' http://127.0.0.1/api/health"