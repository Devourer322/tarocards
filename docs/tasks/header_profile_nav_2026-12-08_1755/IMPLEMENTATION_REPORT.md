# IMPLEMENTATION_REPORT — хедер и профиль

## Запрос

- После входа в шапке вместо Sign In — имя пользователя, клик → `/profile`.
- На профиле секция истории.
- Убрать Profile и History из основной навигации.

## Изменения

| Файл | Суть |
|------|------|
| `webapp/src/components/landing/SiteHeader.tsx` | `useUserStore`: имя/аватар → `/profile`; гостям — кнопка входа (модалка); nav только `primaryNav` |
| `webapp/src/app/profile/ProfilePageClient.tsx` | Блок `#history` с `PracticeHistoryList` |
| `webapp/src/app/history/[id]/HistoryDetailPageClient.tsx` | «Назад» → `/profile#history` |
| `webapp/src/app/sign-in/SignInPageClient.tsx` | Редирект на `/profile`, если уже авторизован |
| `webapp/src/i18n/messages.ts` | `header.openProfile`, `profile.historySection` |

Маршруты `/history` и `/history/[id]` сохранены для прямых ссылок и SEO `noindex`.