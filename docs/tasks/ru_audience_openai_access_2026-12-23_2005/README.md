# RU-аудитория и доступность AI (OpenAI)

**Создано:** 2026-12-23 20:05  
**M7 route:** HEAVY (планирование, без изменений кода)  
**Статус:** план готов к решению по деплою

## Вопрос

Целевая аудитория — РФ. Нужен ли прокси в РФ из‑за OpenAI, и как не потерять «гадающий» AI для пользователей?

## Короткий ответ

| Утверждение | Факт в arcana |
|-------------|---------------|
| Браузер/мобилка ходят в OpenAI | **Нет** — только `POST /api/readings/generate` (и родственные) на **ваш** backend |
| OpenAI вызывается из РФ с устройства пользователя | **Нет** — вызов `api.openai.com` только на сервере (`webapp/src/lib/ai/completion.ts`) |
| Нужен «прокси в РФ → основной сервер → OpenAI» именно для OpenAI | **Обычно нет**; прокси в РФ имеет смысл как **edge для пользователей** (домен, latency, доступность сайта), а не как мост к OpenAI с клиента |
| При недоступности OpenAI приложение ломается | **Нет** — есть static fallback (`source: "static"`) |

## Артефакты M7

| # | Файл |
|---|------|
| 1 | [DISCOVERY_REPORT.md](./DISCOVERY_REPORT.md) |
| 2 | [ARCHITECTURE_CONTEXT.md](./ARCHITECTURE_CONTEXT.md) |
| 3 | [SOLUTION_PLAN.md](./SOLUTION_PLAN.md) |
| 4 | [IMPACT_ANALYSIS.md](./IMPACT_ANALYSIS.md) |
| 5 | [IMPLEMENTATION_SIMULATION.md](./IMPLEMENTATION_SIMULATION.md) |
| 6 | [RISK_MITIGATION.md](./RISK_MITIGATION.md) |
| 7 | [IMPLEMENTATION_REPORT.md](./IMPLEMENTATION_REPORT.md) |

## Рекомендуемое направление (выбор продукта)

1. **Базовый путь:** один backend **вне РФ** (EU/US), где исходящие запросы к OpenAI стабильны; для пользователей в РФ — **домен и CDN/edge в РФ** (reverse proxy на тот же API), без отдельного «OpenAI-прокси».
2. **Если нужна юрисдикция данных (152‑ФЗ):** отдельная ветка — хранение ПДн в РФ + **российский LLM** (YandexGPT / GigaChat) или договорный gateway; не смешивать с «прокси ради OpenAI».
3. **Резерв:** абстракция провайдера LLM (`LLMProvider`) + Azure OpenAI / другой endpoint в EU.

Следующий шаг после выбора хостинга — задача на `OPENAI_BASE_URL` / multi-provider (см. SOLUTION_PLAN).