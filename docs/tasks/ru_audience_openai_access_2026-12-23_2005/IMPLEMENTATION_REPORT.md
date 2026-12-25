# IMPLEMENTATION_REPORT

**Phase:** CLOSE (planning task)  
**Date:** 2026-12-23

---

## Что сделано в рамках задачи

- Подтверждено по коду: **OpenAI только на сервере** (`webapp/src/lib/ai/*`), клиенты (web/mobile) обращаются к **своему API**.
- Зафиксировано: прокси в РФ имеет смысл как **доступный для пользователей вход** на backend, а не как мост «пользователь → OpenAI».
- Подготовлены план P0 (EU backend + RU edge) и P1 (RF data + RF LLM).
- Вынесена отдельная будущая задача: абстракция `LLMProvider` в коде (не реализовано в этой задаче).

## Что не делали

- Изменения кода, деплой, настройка nginx, юридическая экспертиза.

## Рекомендация владельцу продукта

1. Стартовать с **P0**: backend в EU, OpenAI с EU egress, для РФ — **reverse proxy + домен**, mobile `API_BASE_URL` на этот домен.
2. Не ставить primary Next.js в РФ **ради OpenAI**.
3. Если нужен строгий комплаенс — планировать **P1** и российский LLM, а не только прокси.

## Ссылки на код

| Назначение | Файл |
|------------|------|
| OpenAI client | `webapp/src/lib/ai/openai-client.ts` |
| Completion | `webapp/src/lib/ai/completion.ts` |
| Fallback | `webapp/src/lib/ai/generate-reading-text.ts` |
| API | `webapp/src/app/api/readings/generate/route.ts` |
| Web client | `webapp/src/hooks/useAiReadingText.ts` |
| Mobile API base | `mobile/src/config/env.ts` |

## Следующая задача (implementation)

**Название (предложение):** `llm_provider_abstraction_and_prod_ru_edge`  
**Содержание:** env `LLM_PROVIDER`, ops-runbook для RU reverse proxy, synthetic monitoring, запись в `INDEX.md` / `MASTER_REFERENCE.md` после выбора хостинга.