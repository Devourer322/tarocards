# Mobile: профиль в шапке главной (как web SiteHeader)

## Изменения

- Вкладка «Профиль» убрана из tab bar.
- Главная: заголовок **Аркана**, справа кнопка **Профиль** (гость) или имя пользователя (Google).
- Экран профиля — push в root stack (`Profile`), как `/profile` на web.

## Файлы

- `mobile/src/components/ProfileHeaderButton.tsx`
- `mobile/src/navigation/RootNavigator.tsx`
- `mobile/src/navigation/types.ts`
- `mobile/src/screens/HomeScreen.tsx`