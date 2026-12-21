# IMPLEMENTATION_REPORT — вариант A

**Дата:** 2026-12-09  
**Статус:** реализована волна 1 (UI на существующих API)

## Сделано

- Layout `max-w-6xl`, сетка `lg:grid-cols-[1fr_280px]`, sticky rail справа.
- Мобильная сводка: тот же rail в режиме `strip` над основным контентом.
- Виджеты: тариф и кредиты, быстрые 4 практики, статистика по типам, апселл для FREE.
- Рекомендация следующего расклада (`lib/profile/dashboard.ts`).
- История на профиле: preview 5 записей + ссылка `/history`.
- i18n EN/RU для новых строк `messages.profile.*`.

## Файлы

| Файл | Назначение |
|------|------------|
| `webapp/src/lib/profile/dashboard.ts` | stats + recommendation |
| `webapp/src/components/profile/ProfileIdentityRow.tsx` | шапка аккаунта |
| `webapp/src/components/profile/ProfileRecommendationCard.tsx` | CTA рекомендации |
| `webapp/src/components/profile/ProfileDashboardRail.tsx` | rail / mobile strip |
| `webapp/src/components/profile/PracticeHistoryPreview.tsx` | 5 последних |
| `webapp/src/app/profile/ProfilePageClient.tsx` | сборка layout |
| `webapp/src/i18n/messages.ts` | ключи profile |

## Не вошло (волна 2)

- `PATCH` даты рождения в профиле.
- `GET /api/users/me/summary` (агрегация на сервере).
- Playwright visual — не запускался (нет разрешения на терминал).

## Проверка вручную

1. Гость: карточка входа без изменений логики.
2. Авторизованный: rail, рекомендация, preview истории.
3. FREE: блок апселла; PLUS/PRO: «без лимита» и без апселла.
4. Desktop ≥ lg: rail справа sticky; < lg: strip сверху.