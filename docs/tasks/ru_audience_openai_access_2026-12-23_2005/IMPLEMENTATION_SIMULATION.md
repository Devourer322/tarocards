# IMPLEMENTATION_SIMULATION

**Phase:** SIMULATION  
**Date:** 2026-12-23

---

## Сценарий 1: Пользователь в Москве, web, залогинен, P0

1. Открывает `https://arkana.ru/numerology/...`.
2. Edge (RU proxy) отдаёт страницу с EU origin (или SSG cache).
3. Тянет карты, жмёт интерпретацию.
4. Browser `POST https://arkana.ru/api/readings/generate` (same origin).
5. Next на EU обрабатывает запрос, Prisma читает user/plan.
6. Server `openai.chat.completions.create` **с EU egress**.
7. Ответ `{ text, source: "ai" }` → UI.

**Ожидание:** OpenAI не видит IP пользователя.

---

## Сценарий 2: OpenAI недоступен с EU (ключ отозван)

1. Шаги 1–5 как выше.
2. `generateCompletion` catch → `null`.
3. `generateReadingText` → `source: "static"`, текст из `resolveReadingPrompt` fallback.
4. UI показывает статический текст; пользователь не видит 500.

**Проверка:** временно неверный ключ на staging.

---

## Сценарий 3: Mobile, production

1. `API_BASE_URL=https://api.arkana.ru`.
2. `POST /api/readings/generate` с Bearer JWT.
3. Тот же server path что web.

**Проверка:** нет отдельного mobile OpenAI path.

---

## Сценарий 4: Неверная идея — RU backend вызывает OpenAI

1. Перенос Next на VPS в РФ «чтобы ближе к пользователю».
2. Исходящий `api.openai.com` с российского IP — таймауты / блок / нестабильность.
3. Рост `source: static`.

**Вывод:** AI-egress лучше держать в EU; близость к пользователю — на слое HTTP edge.

---

## Сценарий 5: P1 + GigaChat

1. `LLM_PROVIDER=gigachat`, prompts без изменения структуры.
2. `generateCompletion` → другой HTTP client.
3. Monitoring latency (часто выше) и качество RU текста.

---

## Чеклист перед go-live (ops, без кода)

- [ ] `curl` `/api/health` из RU VPS
- [ ] Login OAuth через public URL
- [ ] Один полный reading с `source: ai`
- [ ] Cookie session survive после proxy (не strip `Set-Cookie`)