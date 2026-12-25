# Деплой webapp: arkanaru + arkanataro.duckdns.org

**Создано:** 2026-12-25  
**VPS:** `185.77.136.89` (`ssh arkanaru`)  
**Домен:** https://arkanataro.duckdns.org (целевой origin)

## Почему прошлый деплой не дошёл до конца

См. [DISCOVERY_REPORT.md](./DISCOVERY_REPORT.md) — кратко: **не домен**, а **сборка** (Prisma + обрывы SSH).

## Цель таска

1. ~~Завершить `next build` и `arcana-web` на VPS.~~ ✅  
2. ~~nginx → приложение на домене DuckDNS.~~ ✅ HTTP  
3. **HTTPS (Let's Encrypt)** — HTTP-01 с VPS не проходит → [**HTTPS_DNS01_DUCKDNS.md**](./HTTPS_DNS01_DUCKDNS.md) (бесплатно, нужен token DuckDNS).  
4. Google OAuth: добавить redirect для нового origin.

## M7

| # | Файл |
|---|------|
| 1 | [DISCOVERY_REPORT.md](./DISCOVERY_REPORT.md) |
| 2 | [ARCHITECTURE_CONTEXT.md](./ARCHITECTURE_CONTEXT.md) |
| 3 | [SOLUTION_PLAN.md](./SOLUTION_PLAN.md) |
| 4 | [IMPACT_ANALYSIS.md](./IMPACT_ANALYSIS.md) |
| 5 | [IMPLEMENTATION_SIMULATION.md](./IMPLEMENTATION_SIMULATION.md) |
| 6 | [RISK_MITIGATION.md](./RISK_MITIGATION.md) |
| 7 | [IMPLEMENTATION_REPORT.md](./IMPLEMENTATION_REPORT.md) |

Предыдущая попытка (без домена): [`webapp_deploy_arkanaru_2026-12-25_0932`](../webapp_deploy_arkanaru_2026-12-25_0932/README.md).