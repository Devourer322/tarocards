# Solution Plan: arkanataro.duckdns.org

## 0. DuckDNS

- В панели DuckDNS: hostname `arkanataro` → IP **185.77.136.89**.
- Проверка: `nslookup arkanataro.duckdns.org` → этот IP.

## 1. Очистка VPS перед релизом

```bash
killall -9 node 2>/dev/null || true
# или: reboot
```

## 2. Обновить код и скрипты (с dev-ПК)

```cmd
cd /d d:\arcana
git archive -o %TEMP%\arcana-deploy.tar HEAD webapp prisma scripts/deploy
scp %TEMP%\arcana-deploy.tar arkanaru:/tmp/
scp -r scripts\deploy\arkanaru arkanaru:/tmp/arkanaru-deploy-scripts
scp webapp\.env.local arkanaru:/tmp/arcana.env.local
```

На сервере: распаковка как в прошлом setup + патч URL (см. п. 4).

## 3. Сборка (канон: release.sh)

```bash
export PUBLIC_ORIGIN=https://arkanataro.duckdns.org
bash /opt/arcana/scripts/deploy/arkanaru/release.sh
```

Логика: `npm ci --ignore-scripts --include=dev` → prisma (timeout 300s → **Docker**) → `db:push` → `next build` → `arcana-web` + nginx.

## 4. Production env

В `/opt/arcana/webapp/.env.local`:

```env
AUTH_URL=https://arkanataro.duckdns.org
NEXT_PUBLIC_SITE_URL=https://arkanataro.duckdns.org
DATABASE_URL=postgresql://arcana:arcana@127.0.0.1:5432/arcana
OPENAI_API_KEY=...
```

Без `AUTH_DEV_LOGIN` / `NEXT_PUBLIC_AUTH_DEV_LOGIN`.

Пересборка после смены `NEXT_PUBLIC_*`: `NODE_ENV=production npm run build` + `systemctl restart arcana-web`.

## 5. HTTPS

```bash
apt-get install -y certbot python3-certbot-nginx
certbot --nginx -d arkanataro.duckdns.org --non-interactive --agree-tos -m YOUR_EMAIL
```

Перед certbot: nginx проксирует на :3000, порт 80 открыт.

## 6. Google OAuth

В Google Cloud Console → OAuth client → **Authorized redirect URIs**:

`https://arkanataro.duckdns.org/api/auth/callback/google`

## 7. Проверка

- `https://arkanataro.duckdns.org/` — лендинг  
- `GET /api/health` — ok + database  
- Вход Google (после redirect URI)