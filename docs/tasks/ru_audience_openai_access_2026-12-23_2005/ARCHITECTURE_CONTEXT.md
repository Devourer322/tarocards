# ARCHITECTURE_CONTEXT — Трафик RU и LLM

**Phase:** ARCHITECTURE  
**Date:** 2026-12-23

---

## Текущая архитектура (canonical)

См. `INDEX.md`, `MASTER_REFERENCE.md`, mobile BFF в `docs/tasks/react_native_mobile_app_2026-12-21_1500/DISCOVERY_REPORT.md`.

```
┌─────────────────────────────────────────────────────────────┐
│ Clients                                                      │
│  • webapp (browser) — same-origin /api                       │
│  • mobile — API_BASE_URL                                     │
│  • telegram mini app (план) — тот же backend                 │
└───────────────────────────┬─────────────────────────────────┘
                            │ HTTPS (JSON)
                            ▼
┌─────────────────────────────────────────────────────────────┐
│ webapp (Next.js Route Handlers)                              │
│  Auth: NextAuth cookies / mobile JWT                         │
│  DB: Prisma → PostgreSQL                                     │
│  AI: lib/ai/* (server-only)                                  │
└───────────────────────────┬─────────────────────────────────┘
                            │ HTTPS outbound (server egress)
                            ▼
                    ┌───────────────┐
                    │  OpenAI API   │
                    └───────────────┘
```

**Инвариант проекта:** клиент не импортирует `openai` / `prisma` (зафиксировано в migration docs).

---

## Границы ответственности по «РФ»

| Слой | Что проверять для RU users |
|------|----------------------------|
| DNS / TLS | Доступность `arkana.*` из РФ |
| CDN / edge | Статика, WAF, anti-DDoS |
| Application | Next.js на VPS/Vercel/PaaS |
| Data | PostgreSQL регион |
| AI egress | Регион **сервера**, ключ API, billing entity |

OpenAI **не** является публичным endpoint для клиента — менять mobile/web на «прокси OpenAI» **не требуется**.

---

## Целевые архитектуры (логические)

### 1. Recommended default — «EU app + RU front door»

```
RU user ──► api.arkana.ru (или ru.arkana.app)
              │  Nginx / Cloudflare / Yandex ALB
              │  reverse proxy, TLS in RU-friendly zone
              ▼
            origin EU: app.arkana.com (Next + PG + OpenAI egress)
              │
              └──► api.openai.com (from EU egress)
```

**Роль RU-прокси:** терминировать TLS, стабильный домен, иногда обход блокировок **вашего** зарубежного origin.  
**Не роль:** вызывать OpenAI из РФ-datacenter (часто хуже).

### 2. Compliance-first — «RU data + RU LLM»

```
RU user ──► app in RF jurisdiction
              ├── PostgreSQL in RF
              └── LLM: YandexGPT / GigaChat (in-country API)
```

Потребует: новый провайдер в `completion.ts`, отдельные промпты/лимиты, договоры.

### 3. Hybrid (сложнее, полное решение позже)

- ПДн и история — RF DB.
- AI — EU **inference gateway** без персональных идентификаторов в prompt (псевдонимизация) — только после legal review.

---

## Интеграционные точки для будущего кода

| Файл | Изменение при multi-region / multi-LLM |
|------|----------------------------------------|
| `webapp/src/lib/ai/openai-client.ts` | `baseURL`, provider selection |
| `webapp/src/lib/ai/completion.ts` | интерфейс `LlmClient` |
| `webapp/src/lib/ai/generate-reading-text.ts` | метрики `source`, provider id |
| env | `LLM_PROVIDER`, `OPENAI_BASE_URL`, keys per provider |

Без этого достаточно правильно выбрать **регион VPS** для единственного backend.

---

## Auth и mobile (не OpenAI, но RU-relevant)

- Google Sign-In из РФ может быть нестабилен — уже в roadmap Apple/Google mobile auth.
- `API_BASE_URL` в production должен указывать на **доступный из РФ** host (часто `.ru` или global CDN).