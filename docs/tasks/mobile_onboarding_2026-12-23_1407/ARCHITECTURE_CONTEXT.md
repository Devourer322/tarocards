# ARCHITECTURE_CONTEXT — Mobile onboarding

## Поток данных

```mermaid
flowchart TD
  A[App boot AuthProvider] --> B[getMe]
  B --> C{onboardingCompletedAt?}
  C -->|null| D[OnboardingStack]
  C -->|set| E[MainTabs Stack]
  D --> F[PATCH /api/users/me шаги 1-2]
  D --> G[Локальный расчёт знака и числа судьбы]
  D --> H[Выбор cardId]
  H --> I[context + generate + savePractice]
  I --> J[PATCH completeOnboarding]
  J --> E
```

## Слои

| Слой | Ответственность |
|------|-----------------|
| `prisma/schema.prisma` | `birthTimeApprox`, `onboardingCompletedAt` |
| `webapp/src/lib/db/users.ts` | `mapUserToPublic`, `updateUserProfile` |
| `webapp/src/app/api/users/me/route.ts` | GET + PATCH |
| `webapp/src/lib/readings/build-reading-context.ts` | `tarot-daily` + опциональный `cardId` |
| `mobile/src/screens/OnboardingScreen.tsx` | UI wizard |
| `mobile/src/navigation/RootNavigator.tsx` | Gate |
| `mobile/src/lib/astrology/zodiac.ts` | Копия доменной логики webapp |
| `mobile/src/lib/numerology/destiny-number.ts` | Копия доменной логики webapp |

## Контракт `PublicUser` (расширение)

- `birthTimeApprox: string | null` — `HH:mm`  
- `onboardingCompletedAt: string | null` — ISO; `null` → показываем онбординг  

## Безопасность

- PATCH только для аутентифицированного пользователя (`getSessionUserFromRequest`).  
- Валидация даты (`isValidBirthDateInput`), времени (`^\d{2}:\d{2}$`), имени (trim, длина).  
- `completeOnboarding: true` только если уже есть `birthDate` и имя не пустое.