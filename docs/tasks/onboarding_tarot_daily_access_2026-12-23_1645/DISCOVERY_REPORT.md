# Discovery: «Нужна подписка Plus или Pro» на шаге карты дня

## Симптом
После выбора карты в онбординге — ошибка про Plus/Pro, `completeOnboarding` не вызывается.

## Причина
`tarot-daily` в `READING_FREE_ACCESS_RULES` = `premium_only`.  
`POST /api/readings/context` и `.../generate` вызывают `assertCanStartReading` → **403** для `FREE` гостя.

Онбординг mobile намеренно использует `tarot-daily` (`OnboardingScreen.finishWithCard`), но исключения для незавершённого онбординга не было.

## Не путать с
Сообщение «Нет практик» — лимит `availablePractice` (другое). Здесь — именно текст премиум-блока из каталога доступа.