# DISCOVERY_REPORT — RU-аудитория и OpenAI

**Phase:** DISCOVERY  
**Date:** 2026-12-23

---

## Исходный запрос

Приложение на русскую аудиторию. Опасение: из РФ нельзя ходить в OpenAI; идея — сервер в РФ как прокси к основному серверу, чтобы не блокировали трафик.

---

## Факты по кодовой базе (arcana)

### Кто куда ходит

```
[Web browser]  ──POST /api/readings/generate──► [Next.js webapp API]
[Mobile RN]    ──POST …/api/... (API_BASE_URL)──► [тот же webapp API]
                                                      │
                                                      ▼
                                            generateReadingText()
                                                      │
                                                      ▼
                                            generateCompletion()
                                                      │
                                                      ▼
                                            OpenAI SDK (server-only)
                                            OPENAI_API_KEY, api.openai.com
```

| Компонент | Путь | OpenAI с клиента? |
|-----------|------|-------------------|
| Web AI-текст | `webapp/src/hooks/useAiReadingText.ts` → `/api/readings/generate` | Нет |
| API | `webapp/src/app/api/readings/generate/route.ts` | Нет |
| Генерация | `webapp/src/lib/ai/generate-reading-text.ts` | Нет |
| Клиент OpenAI | `webapp/src/lib/ai/openai-client.ts` — только `process.env.OPENAI_API_KEY` | Сервер |
| Mobile | `mobile/src/api/client.ts` — только `API_BASE_URL` | Нет |

**Вывод:** пользователь в РФ **не** устанавливает соединение с OpenAI. Он устанавливает соединение с **вашим** origin (`NEXT_PUBLIC_SITE_URL` / production domain / `API_BASE_URL` в mobile).

### Поведение при сбое AI

`generate-reading-text.ts`: если `generateCompletion` вернул `null` (нет ключа, ошибка сети, пустой ответ) → возвращается `resolved.fallback`, `source: "static"`.

Клиент (`useAiReadingText`) при HTTP-ошибке тоже показывает локальный `fallback`.

### Стек и env

- `OPENAI_API_KEY`, опционально `OPENAI_MODEL` (default `gpt-4o-mini`) — см. `MASTER_REFERENCE.md`, `webapp/src/lib/ai/completion.ts`.
- Деплой с полноценным API: GitHub Pages **не** подходит (статика); в задачах упоминались Vercel/VPS/`next start` (`docs/tasks/telegram_mini_app_launch_2026-12-21_1828`).

### i18n

`defaultLocale: "ru"` — продукт уже ориентирован на русскоязычных пользователей; вопрос не в языке, а в **сетевой и юридической** доступности backend.

---

## Распространённое заблуждение

«Запросы из России идут на сервер не в РФ → блокируют OpenAI».

**Корректнее:**

1. Запросы из РФ идут на **ваш API-хостинг** (любая страна).
2. Запросы к OpenAI идут **с IP вашего сервера**, не с IP пользователя.
3. Риск для AI — **исходящий** доступ **сервера** к `api.openai.com`, а не геолокация пользователя.
4. Обратная ситуация: backend **внутри РФ** часто **хуже** достаёт OpenAI (исходящие ограничения/политики провайдеров), чем VPS в EU.

---

## Что реально может «ломать» опыт в РФ

| Риск | Слой | Связь с OpenAI |
|------|------|----------------|
| Домен приложения в реестре / недоступен | Пользователь → ваш API | Косвенно (нет API → только static fallback у залогиненных сценариев) |
| Медленный маршрут до зарубежного хостинга | Latency | Нет |
| Google OAuth / Telegram / IAP | Auth / billing | Отдельно от OpenAI |
| 152‑ФЗ (ПДн граждан РФ) | БД, профиль, история | Может **запретить** хранение/обработку ПДн за рубежом без оснований — это не про блок OpenAI, а про **размещение PostgreSQL и юрлицо** |
| Санкционные/ToS ограничения OpenAI | Сервер → OpenAI | Зависит от юрлица и региона **аккаунта** OpenAI, не пользователя |

---

## Альтернативы (краткий список)

| ID | Вариант | Назначение |
|----|---------|------------|
| A | Один backend EU/US + OpenAI | Минимум инфраструктуры |
| B | EU backend + **RU edge** (reverse proxy, тот же API) | Доступность/домен `.ru` для пользователей |
| C | `LLMProvider`: OpenAI + fallback российский LLM | Комплаенс + устойчивость |
| D | Azure OpenAI (EU region) | Корпоративный контракт, другой endpoint |
| E | RU-only backend + туннель к LLM за рубежом | Юридически спорно; не default |

---

## Discovery: открытые решения для стейкхолдера

1. Где будет жить production: только зарубежный VPS / Vercel, или обязателен **хостинг БД в РФ**?
2. ПДн в промптах (имя, дата рождения, город) — нужна ли **локализация данных** по 152‑ФЗ на первом релизе в РФ?
3. Допустим ли static fallback как норма при блокировках, или AI обязателен для monetization (Plus/Pro)?

---

## Метрики успеха (для будущей реализации)

- Доля `source: "ai"` vs `static` для RU IP (логировать без ПДн).
- p95 latency `POST /api/readings/generate` из РФ.
- Доступность health с мониторинга в РФ.