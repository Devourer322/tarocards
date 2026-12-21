# Discovery: базовые vs продвинутые расклады

## Запрос
Базовый расклад — доступен без барьеров; продвинутые — в blur-блоке ниже, по подписке.

## Текущее поведение (до изменений)
- Все сценарии с лендинга вызывали `requestDirectReading` → вход и списание `availablePractice`.
- Категории лендинга: `core` («Базовые»), `love` / `fortune` / `decisions` — без разделения доступа.
- Поля подписки в Prisma не было; биллинг только в UI тарифов.

## Решение
| Слой | Базовые | Продвинутые |
|------|---------|-------------|
| Лендинг | Категория `core`, без blur | Остальные категории в `AdvancedReadingsBlur` |
| Доступ | `tarot-three`, `tarot-yes-no`, `tarot-celtic` — без входа, без списания кредита | `tarot-relationship`, `tarot-daily` + нереализованные slug → Plus/Pro |
| БД | `User.subscriptionPlan` FREE \| PLUS \| PRO | Plus/Pro: безлимит AI без decrement кредита |

## Риски
- Нужен `npm run db:push` в `webapp` после миграции схемы.
- Реальный биллинг пока не выставляет `subscriptionPlan` — тест Plus/Pro вручную в БД.