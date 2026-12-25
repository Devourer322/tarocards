# Implementation: доступ к карте дня в онбординге

## Изменения (webapp)
- `isOnboardingCeremonyReadingAccess` — `tarot-daily` + `onboardingCompletedAt == null` → `canStart: true`.
- `getReadingAccessUi` — применяет исключение до правила `premium_only`.
- `createPracticeForUser` — первая карта дня в онбординге не списывает кредит (как complimentary).
- `GET /api/readings/access` — передаёт `onboardingCompletedAt` в карту доступа.

## После деплоя / локально
Перезапуск `npm run dev` (webapp). **Пересборка APK не нужна** — логика на API.

## Проверка
Гость FREE, онбординг не завершён → выбор карты → церемония → текст → «Войти в приложение».

После `completeOnboarding` повторный `tarot-daily` снова только Plus/Pro.