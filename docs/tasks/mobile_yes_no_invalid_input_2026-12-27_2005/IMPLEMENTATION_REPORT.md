# IMPLEMENTATION_REPORT

## Причина

`POST /api/readings/context` возвращает `Invalid reading or input`, если `buildReadingContext('tarot-yes-no', input)` получает пустой `question` (см. `build-reading-context.ts`).

На mobile можно было нажать **«Получить расклад»** без вопроса или с вопросом &lt; 5 символов (на web кнопка заблокирована).

## Исправление

- `mobile/src/lib/reading/prepare-practice-input.ts` — валидация полей каталога, trim, вопрос 5–200 символов (как web).
- `PracticeScreen` — проверка перед API, `input` с trim, сброс формы при смене `readingId`, кнопка неактивна пока форма невалидна, понятное сообщение при 400.

Пересборка APK: `npm run mobile:apk:release`.