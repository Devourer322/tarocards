# Implementation: onboarding step reset fix

## Изменения
1. `mobile/src/auth/AuthContext.tsx` — полноэкранный `loading` только при первом входе (`user === null` до запроса).
2. `applyUser()` — обновление пользователя из ответа `PATCH` без лишнего `GET`.
3. `mobile/src/lib/onboarding/needs-onboarding.ts` — `resolveOnboardingStep()` для восстановления шага после remount.
4. `OnboardingScreen` — `applyUser` после шагов birth/name; продвижение шага по данным профиля.

## Проверка на устройстве
- Дата + время → «Далее» → **Шаг 2**, заголовок «Как к вам обращаться?».
- Нет мигания полноэкранного «Аркана» между шагами.
- Полный проход до карты дня и выход в приложение.

## Пересборка
`npm run android:apk` в `mobile/`, затем `adb install -r`.