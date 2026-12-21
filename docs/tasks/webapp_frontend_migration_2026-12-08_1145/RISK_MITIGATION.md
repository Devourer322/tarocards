# RISK_MITIGATION

**Date:** 2026-12-08

| ID | Риск | Уровень | Митигация |
|----|------|---------|-----------|
| R1 | Auth cookie не работает cross-port/origin | 🔴 | Единый origin через reverse proxy; env `AUTH_URL` = webapp URL; e2e тест login |
| R2 | Next 15 vs 16 расхождение | 🟡 | API только HTTP; не шарить RSC-компоненты между app; позже выровнять версию |
| R3 | Дублирование lib tarot/runes | 🟡 | `packages/core` с волны 0–1; CI check на drift |
| R4 | 404 на `/reading/*` ломает доверие | 🟡 | Волна 2: заменить href в `landing-data` на реальные routes |
| R5 | Регресс AI prompts | 🟡 | Не трогать `resolve-reading.ts`; только client context parity |
| R6 | Рост bundle / LCP | 🟡 | lazy load reading chunks; optimize tarot jpg |
| R7 | Telegram TMA в новом layout | 🟡 | Порт provider + тест на HTTPS staging |
| R8 | Два dev-сервера — ошибка новичков | 🟢 | `npm run dev:all` script + README |
| R9 | Визуальный regress aitarot clone | 🟢 | Сохранить Playwright snapshots; readings вне visual baseline |
| R10 | Scope creep (30+ slug aitarot) | 🟡 | Явный MVP = 19 practiceId; остальное backlog |

## Rollback plan

До cutover: production остаётся на legacy UI; webapp на preview subdomain.  
После cutover: feature flag ingress на legacy service; DB не откатывается.

**Status:** RISKS DOCUMENTED