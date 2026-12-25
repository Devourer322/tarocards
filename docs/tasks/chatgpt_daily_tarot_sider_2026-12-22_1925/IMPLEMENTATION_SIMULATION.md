# IMPLEMENTATION_SIMULATION

Симуляция **гипотетического** паритета для `tarot-three` (не выполнялось).

## Сценарий A — только вопрос

1. Пользователь открывает «Три карты».
2. Поле: «О чём спросить карты?» (optional skip).
3. `POST /api/readings/generate` с `{ question, cardIds, positionTemplate: "past-present-future" }`.
4. Результат как сейчас + упоминание вопроса в AI.

**Неизвестные:** лимит длины вопроса, модерация, сохранение в Prisma JSON.

## Сценарий B — выбор шаблона позиций

1. После вопроса — picker: «Прошлое–Настоящее–Будущее» / «Проблема–Причина–Решение».
2. `buildTarotThreeResult` хранит `positionLabels[]`.
3. History replay показывает те же подписи.

**Неизвестные:** миграция старых записей (default P-P-F).

## Сценарий C — reversed

1. `drawThreeCards()` → `{ cardId, reversed: boolean }`.
2. CSS rotate 180° на `FlippableTarotCard`.
3. Промпт: «если reversed — интерпретируй как перевёрнутое значение».

**Неизвестные:** нужен ли статический слой reversed meanings в RU для fallback без AI.

## Вердикт симуляции

Минимальный осмысленный шаг к паритету с Daily Tarot без MCP: **A + B** без reversed. Reversed и user-driven draw — отдельные задачи.