# IMPACT_ANALYSIS

**Phase:** IMPACT  
**Date:** 2026-12-23

---

## Затрагиваемые системы

| Система | P0 (EU + RU proxy) | P1 (RF data + RF LLM) |
|---------|--------------------|------------------------|
| webapp API | Public URL, `AUTH_URL`, cookies | Регион БД, возможно хостинг |
| PostgreSQL | EU region | RF mandatory |
| OpenAI | Без изменений кода | Замена/дополнение провайдера |
| mobile `API_BASE_URL` | Новый production URL | Тот же |
| GitHub Pages preview | Без AI | Без AI |
| Premium / IAP | Нет прямого влияния | Договор с LLM → cost model |
| i18n RU | Уже default | Без изменений |

---

## Регрессии

| Сценарий | Вероятность | Митигация |
|----------|-------------|-----------|
| Auth cookies ломаются за proxy | Средняя | Один canonical `AUTH_URL`, `Secure`, `SameSite`, trusted proxy headers |
| Двойной hop latency | Средняя | Edge близко к RU, keep-alive к origin |
| Static fallback вместо AI | Низкая при EU origin | Алерты по доле `static` |
| Рассинхрон mobile/web API host | Средняя | Единый `api.*` в CI env |

---

## Edge cases

- Гость без логина на web: AI не вызывается (`useAiReadingText` → static до login).
- Нет `OPENAI_API_KEY`: всегда static (уже сейчас).
- Промпты с датой рождения / именем — при P1 нельзя отправлять в US OpenAI без правового основания.
- Telegram Mini App: тот же origin constraint что и web.

---

## Стоимость

| Статья | P0 | P1 |
|--------|----|----|
| Infra | EU VPS + proxy | RF DB + app + LLM API |
| OpenAI | Текущая модель | Снижение или 0 |
| Разработка | Низкая (ops) | Средняя (LLM adapter) |