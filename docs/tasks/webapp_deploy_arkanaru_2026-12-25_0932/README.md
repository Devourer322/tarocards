# Деплой webapp на arkanaru

**VPS:** `185.77.136.89` (`ssh arkanaru`)  
**Каталог на сервере:** `/opt/arcana`  
**Публичный URL (первый запуск):** http://185.77.136.89

## Стек на VPS

| Компонент | Реализация |
|-----------|------------|
| Node.js | 22.x (`/usr/local`, tarball) |
| PostgreSQL 16 | системный пакет, БД `arcana` / пользователь `arcana` |
| Приложение | `npm run build` → `systemd` unit `arcana-web` (порт 3000, localhost) |
| Прокси | nginx :80 → `127.0.0.1:3000` |

## Повторный релиз

С локальной машины (после коммита deploy-скриптов):

```cmd
cd /d d:\arcana
git archive -o %TEMP%\arcana-deploy.tar HEAD webapp prisma scripts/deploy
scp %TEMP%\arcana-deploy.tar arkanaru:/tmp/
scp scripts\deploy\arkanaru\release.sh arkanaru:/tmp/arkanaru-remote-release.sh
ssh arkanaru bash /tmp/arkanaru-remote-setup.sh
ssh arkanaru bash /tmp/arkanaru-remote-release.sh
```

Секреты: `webapp/.env.local` → `scp` на сервер в `/tmp/arcana.env.local` (не в git).

## Проверка

```cmd
curl -sS http://185.77.136.89/api/health
ssh arkanaru systemctl status arcana-web
```

## Дальше (не в этом релизе)

- Домен + Let's Encrypt (`certbot`)
- `AUTH_URL` / `NEXT_PUBLIC_SITE_URL` на HTTPS-домен
- Redirect URIs в Google Cloud Console
- `OPENAI_API_KEY` в `.env.local` на сервере (если не был в загруженном файле)
- Отключить dev-login (убрано с prod `.env`)

## M7

| Фаза | Файл |
|------|------|
| Discovery | [DISCOVERY_REPORT.md](./DISCOVERY_REPORT.md) |
| Report | [IMPLEMENTATION_REPORT.md](./IMPLEMENTATION_REPORT.md) |