# Деплой webapp 2026-12-27

**Origin:** https://arkanataro.duckdns.org  
**VPS:** `ssh arkanaru` → `/opt/arcana`

## Что выкатили (patch tar)

- `/account/delete`, i18n legal, футер
- Новые фоновые tarot webp (CosmicBackdrop)
- `scripts/deploy/arkanaru/*` (в т.ч. `apply-patch-and-release.sh`)

`.env.local` на сервере **не трогали**.

## Команды

```cmd
cd /d d:\arcana
tar -cf %TEMP%\arcana-patch.tar webapp/src prisma scripts/deploy webapp/public/assets/tarot/card-back.webp webapp/public/assets/tarot/major/*.webp
scp %TEMP%\arcana-patch.tar arkanaru:/tmp/
scp scripts\deploy\arkanaru\apply-patch-and-release.sh arkanaru:/tmp/
ssh arkanaru bash /tmp/apply-patch-and-release.sh
```

Полный архив ~55MB по scp обрывался (`Connection reset`); patch ~2.5MB прошёл.

## Проверка

- `GET /api/health`
- `GET /account/delete`
- Лендинг + фоновые карты (hard reload)

## HTTPS (после релиза)

Сертификат **был** (acme.sh DNS-01, 2025-12-25, `/etc/nginx/ssl/`). `release.sh` затирал nginx **только HTTP** из старого `nginx-arcana.conf`. Конфиг в репо обновлён (443 + redirect), на VPS перезалит и `nginx reload`.

## Опционально

`NEXT_PUBLIC_SUPPORT_EMAIL` в `/opt/arcana/webapp/.env.local` + `NODE_ENV=production npm run build` на VPS, если нужен mailto на странице удаления.