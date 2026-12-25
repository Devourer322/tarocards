# DISCOVERY_REPORT — Mobile onboarding

**Phase:** DISCOVERY · **Date:** 2026-12-23

## Текущее состояние

| Область | Факт |
|---------|------|
| Mobile auth | Гость по умолчанию (`POST /api/mobile/auth/guest`), JWT Bearer |
| Профиль | Только `GET /api/users/me` — **нет** обновления полей |
| User в Prisma | `birthDate`, `username`; нет времени рождения и флага онбординга |
| Онбординг в коде | Отсутствует (`grep onboard` — 0) |
| Навигация | `RootNavigator` сразу в `MainTabs` после `getMe()` |
| Зодиак / число судьбы | `webapp/src/lib/astrology/zodiac.ts`, `numerology/destiny-number.ts`; в mobile — только `daily-number` |
| Карта дня | Web: авто-вытягивание; mobile: `tarot-daily` premium-only на клиенте; API `generate` не режет по тарифу |
| Таро assets | `mobile/assets/readings/tarot`, `tarotImageSources.generated.ts` |

## Пробелы (корневые)

1. Нет серверного сохранения имени и даты рождения с mobile.  
2. Нет признака «онбординг завершён» — нельзя надёжно блокировать UI.  
3. `buildReadingContext('tarot-daily')` игнорирует выбранную пользователем карту (всегда `drawDailyCard()`).

## Критерии успеха (из запроса)

- Три осмысленных шага ввода (дата/время → имя → профиль) + выбор карты дня.  
- Информация по дате/времени (знак зодиака и связанное).  
- Нельзя пропустить / закрыть в основное приложение.  
- Данные сохраняются на пользователя в БД.

## Открытые решения (закрыты в SOLUTION_PLAN)

| Вопрос | Решение |
|--------|---------|
| Точное время vs приблизительное | 4 интервала суток → сохраняем `HH:mm` (`birthTimeApprox`) |
| Имя | `username` через `generateUniqueUsername` |
| Существующие пользователи | `onboardingCompletedAt = null` → пройдут онбординг; опциональная data-migration в отчёте |
| Премиум на карте дня в онбординге | Отдельный поток без `isPracticePremiumLocked`; API generate без paywall |