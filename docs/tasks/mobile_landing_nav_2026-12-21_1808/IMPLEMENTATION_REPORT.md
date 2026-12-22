# IMPLEMENTATION_REPORT

**Статус:** реализовано (2026-12-21).

## Сделано

- Bottom tabs: **Таро · Нумерология · Астрология · Руны** (`RootNavigator.tsx`, `PracticeCategoryScreen.tsx`).
- Шапка каждой вкладки: `ProfileHeaderButton` — гость **«Войти»**, авторизованный — имя; оба открывают **Profile**.
- **История** — stack-экран, вход с профиля («История раскладов»).
- Мета вкладок (символы, описания): `mobile/src/navigation/tab-config.ts` (синхрон с web RU services).

## Не в этой волне

- Полный лендинг-паритет (hero, веер карт, `ReadingsSection`) — отдельная UI-волна.