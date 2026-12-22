# Mobile — подзаголовки практик в списке

## Задача
Краткое описание в одну строку у каждой практики в списке вкладки.

## Решение
- `PracticeDefinition.subtitle` — 19 коротких строк, согласованы с `webapp/src/i18n/practices/copy.ts` (RU), укорочены под мобильную строку.
- `hint` остаётся только на экране практики (поля, формат).
- `PracticeCategoryScreen`: `numberOfLines={1}`, `ellipsizeMode="tail"`.

## Файлы
- `mobile/src/practices/practice-catalog.ts`
- `mobile/src/screens/PracticeCategoryScreen.tsx`