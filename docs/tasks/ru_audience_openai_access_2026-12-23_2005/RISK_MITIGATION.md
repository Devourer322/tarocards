# RISK_MITIGATION

**Phase:** RISK  
**Date:** 2026-12-23

---

| ID | Риск | Уровень | Митигация |
|----|------|---------|-----------|
| R1 | Блокировка зарубежного домена в РФ | 🟡 | Домен `.ru`, edge proxy, мониторинг |
| R2 | 152‑ФЗ / хранение ПДн | 🔴 при P1 | Юрист, RF DB, RF LLM; не игнорировать при monetization в РФ |
| R3 | OpenAI ToS / регион аккаунта | 🟡 | Billing entity EU; не использовать RU proxy для обхода ToS |
| R4 | Утечка `OPENAI_API_KEY` через client proxy | 🔴 | Ключ только server env; запрет browser→OpenAI |
| R5 | Auth за reverse proxy | 🟡 | `AUTH_URL` = публичный URL; документация nginx headers |
| R6 | Деградация в static без алертов | 🟢 | Метрика `source`, Sentry/log aggregation |
| R7 | Google OAuth в РФ | 🟡 | Apple/Telegram/guest — уже в roadmap |
| R8 | Два origin (ru + com) ломают mobile cookies | 🟡 | Один API host в `API_BASE_URL` |

---

## Critical — решить до production в РФ

1. **R2:** явное решение P0 vs P1 и текст privacy policy.
2. **R4:** не реализовывать «OpenAI proxy endpoint» для клиента.

---

## Major — review

- Выбор хостера с исходящим доступом к OpenAI (тест `curl api.openai.com` с VPS до покупки).
- Резервный LLM provider в roadmap, если OpenAI изменит политику.