# SOLUTION_PLAN — Как сделать доступным в РФ

**Phase:** SOLUTION  
**Date:** 2026-12-23

---

## Рекомендация (приоритет)

### Шаг 0 — Зафиксировать требование

Выбрать одно:

| Режим | Описание |
|-------|----------|
| **P0 — Продуктовый** | Максимум пользователей в РФ, допустим зарубежный хостинг ПДн на старте (типовой стартап) |
| **P1 — Комплаенс** | ПДн граждан РФ только в РФ с первого дня |

Ниже — ветки для P0 и P1.

---

## P0: Продуктовый запуск (рекомендуется как первый production)

1. **Разместить единый backend** в EU (Hetzner/Fly.io/Vercel + external Postgres в EU).
2. **OpenAI** — ключ на юрлицо/регион, где аккаунт легален; исходящий трафик с EU-сервера.
3. **Для пользователей в РФ:**
   - Публичный API и сайт на домене, который не планируется блокировать (часто отдельный `.ru` + нормальный TLS).
   - **Reverse proxy в РФ или у провайдера с хорошим пирингом в РФ** (Yandex Cloud ALB, Selectel, или Cloudflare с осторожностью к блокировкам CF).
   - Прокси **проксирует только ваш origin** (`proxy_pass https://eu-origin`), не «OpenAI с телефона».
4. **Mobile:** `API_BASE_URL=https://api.<доступный-из-РФ-домен>`.
5. **Мониторинг:** synthetic check из РФ на `/api/health` и один smoke `readings/generate` с тест-аккаунтом.
6. **Наблюдаемость AI:** лог `readingId`, `source: ai|static`, без текста промпта в логах.

**Не делать в P0:** отдельный российский сервер, который сам ходит в OpenAI «ради пользователей» — чаще ухудшает ситуацию.

---

## P1: Комплаенс 152‑ФЗ + AI

1. PostgreSQL и бэкапы в РФ (Selectel, YC Managed PostgreSQL, VK Cloud).
2. Next.js app в РФ **или** split: RF API для `/api/users`, EU read-only — только если legal ок; иначе monolith в РФ.
3. **LLM:** интеграция YandexGPT / GigaChat через тот же слой, что сейчас `generateCompletion`.
4. OpenAI — опционально только для неперсонализированных промптов или отключён.
5. Политика конфиденциальности и DPA с провайдером LLM.

---

## Улучшение кодовой базы (полное решение, одна задача на реализацию)

Минимальный объём для гибкости:

1. `getLlmClient(): LlmClient | null` — OpenAI-compatible SDK с `baseURL` из env.
2. Env:
   - `LLM_PROVIDER=openai|azure|yandex|gigachat|static-only`
   - `OPENAI_BASE_URL` (default OpenAI)
   - ключи по провайдеру
3. Feature flag: `static-only` для staging в РФ без ключей.
4. Документ `docs/features/llm-providers.md` + шаблон в `docs/env.local.template`.

Оценка: 1–2 дня без UI, с тестами smoke на `source`.

---

## Деплой-схема (P0) — пример

```text
                    ┌─────────────────────┐
  User RU ─────────►│  ru-proxy (RF/EU)   │
                    │  arkana.ru          │
                    └──────────┬──────────┘
                               │
                    ┌──────────▼──────────┐
                    │  origin EU          │
                    │  Next + Prisma      │
                    │  OPENAI_API_KEY     │
                    └──────────┬──────────┘
                               │
                    ┌──────────▼──────────┐
                    │  api.openai.com     │
                    └─────────────────────┘
```

Nginx (схема):

- `location /` → upstream EU Next.js
- Проброс заголовков `X-Forwarded-For`, `Host` согласован с `AUTH_URL` / cookies (см. migration RISK: единый public origin).

---

## Что не является решением

- VPN/прокси **на устройстве** пользователя — вне продукта.
- Вызов OpenAI с браузера через публичный proxy — утечка ключа, запрещено.
- «Два бэкенда» с разной бизнес-логикой — дублирование (уже отклонено в mobile discovery).

---

## Критерии готовности

- [ ] Выбран P0 или P1
- [ ] Production domain доступен synthetic monitor из РФ
- [ ] `source: ai` > порога (например 95%) на staging
- [ ] Privacy policy отражает регион обработки ПДн и LLM-провайдера