# Implementation Report

**Дата:** 2026-12-25  
**Статус:** приложение на VPS **работает**; HTTPS и домен — **ждут DuckDNS**.

## Выполнено по SOLUTION_PLAN

| Шаг | Результат |
|-----|-----------|
| 0 DuckDNS | ✅ `arkanataro.duckdns.org` → **185.77.136.89** (2026-12-25) |
| 1 Очистка | `killall node` |
| 2 Код + env | `git archive` + scp, `/opt/arcana` обновлён |
| 3 `release.sh` | ✅ `next build`, nginx, PostgreSQL system |
| 4 env prod | `AUTH_URL` / `NEXT_PUBLIC_SITE_URL` → `https://arkanataro.duckdns.org` (после TLS заработает и по домену) |
| 5 certbot | ⚠️ HTTP-01: LE не забирает challenge (`Error getting validation data`); rate-limit до **12:24 UTC**; **443 не слушается** |
| 6 Google OAuth | ⏳ вручную: redirect URI в Console |
| 7 Проверка | ✅ `http://arkanataro.duckdns.org/api/health` и по IP → `database: ok` |

## Исправление вне плана (обязательно для EXEC)

`arcana-web.service`: `ExecStart` → `/usr/local/bin/npm` (Node установлен tarball, не `/usr/bin/npm`). Иначе **203/EXEC** и nginx **502**.

## Certbot (повтор при доступности LE API)

```bash
certbot --nginx -d arkanataro.duckdns.org --non-interactive --agree-tos -m YOUR_EMAIL --redirect
systemctl reload nginx
```

Если снова `ReadTimeout` к `acme-v02.api.letsencrypt.org` — сеть/фильтр исходящего HTTPS с VPS; попробовать в другое время или DNS-01 (не в текущем плане).

Проверка: `curl -fsS https://arkanataro.duckdns.org/api/health`

## Осталось

- [x] DuckDNS → **185.77.136.89**
- [ ] Успешный certbot (шаг 5)
- [ ] Google redirect URI (шаг 6)
- [ ] `OPENAI_API_KEY` в `/opt/arcana/webapp/.env.local` (если нет — AI не работает)