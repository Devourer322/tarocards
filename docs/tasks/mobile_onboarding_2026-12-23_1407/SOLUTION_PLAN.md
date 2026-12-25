# SOLUTION_PLAN — Mobile onboarding

## Экраны (4 шага UI)

1. **Дата рождения** — `TextInput` `ГГГГ-ММ-ДД` (как в `PracticeScreen`) + 4 чипа времени суток.  
2. **Имя** — текст, мин. 2 символа, без кнопки «пропустить».  
3. **Ваш профиль** — знак (символ, название, стихия, диапазон дат), число судьбы (title + accent), имя; кнопка «Далее».  
4. **Карта дня** — 3 рубашки (`TAROT_CARD_BACK_SOURCE`), выбор → церемония → текст → `completeOnboarding`.

## API

`PATCH /api/users/me`

```json
{
  "username": "Мария",
  "birthDate": "1995-08-12",
  "birthTimeApprox": "15:00",
  "completeOnboarding": true
}
```

Частичные PATCH на шагах 1–2; финальный PATCH после сохранения практики.

## Mobile client

- `updateProfile()` в `api/client.ts`  
- `needsOnboarding(user)` → `!user.onboardingCompletedAt`  
- `OnboardingScreen` без `navigation` назад в Main; hardware back на Android — `BackHandler` блок на онбординге.

## Доменные копии

Синхрон-комментарий «Синхрон с webapp/...» для `zodiac.ts` и `destiny-number.ts` (как `daily-number.ts`).

## Завершение онбординга

Последовательность на шаге 4:

1. `buildReadingContext('tarot-daily', { cardId })`  
2. `generateReading(...)`  
3. `savePractice('tarot-daily', payload)`  
4. `updateProfile({ completeOnboarding: true })`  
5. `refreshUser()`