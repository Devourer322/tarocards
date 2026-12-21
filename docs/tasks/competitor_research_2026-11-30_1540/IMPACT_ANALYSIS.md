# IMPACT_ANALYSIS — последствия внедрения идей

**Дата:** 2026-11-30

## Матрица влияния

| Идея (волна 1) | UX | БД / Prisma | API cost (OpenAI) | SEO | Риск регрессии |
|----------------|-----|-------------|-------------------|-----|----------------|
| Birth profile | Высокий — меньше повторного ввода | Новая таблица, миграция | Нейтрально | Средний (landing «натал») | Низкий |
| Personal day number | Средний | Опционально к profile | −1 вызов если заменяет generic daily | Средний | Низкий |
| Transit today | Высокий | Нет | +1 вызов/день/юзер | Высокий | Средний (точность эфемериса) |
| Daily briefing (tarot+astro) | Высокий | Нет | +0..1 | Высокий | Низкий |
| Share card | Средний | Нет | Нет | Высокий (виральность) | Низкий |
| Follow-up chat | Высокий | Опционально thread | +N токенов | Низкий | Средний (модерация, abuse) |
| Chart wheel (P1) | Очень высокий | Кэш позиций | Мало | Высокий | Средний (a11y, mobile) |

## Затронутые модули (при реализации P0)

| Модуль | Изменение |
|--------|-----------|
| `prisma/schema.prisma` | `BirthProfile`, возможно `ReadingFollowUp` |
| `src/app/profile` | UI редактирования профиля рождения |
| `src/lib/ai/resolve-reading.ts` | `astro-transit-today`, персональный `num-daily-personal` |
| `src/lib/astrology/*` | Эфемериды, аспекты |
| `src/app/history/[id]` | Share, export, follow-up UI |
| `docs/features/` | Новые feature-циклы |
| `INDEX.md` | Ссылки на birth profile / daily briefing |

## SEO / SSG

- **Angel numbers / глоссарий карт** — статические страницы (паттерн как у конкурентов для органики).
- **Не ломать** текущий CSR-остров Hero при добавлении daily briefing — вынести в отдельную секцию или post-login.

## Telegram Mini App

- Birth profile + daily briefing + share в TG — естественный канал (см. ongoing task `telegram-mini-app`).
- Push-напоминания — через Bot API, не through web-only.

## Нагрузка и лимиты

- Follow-up и транзиты увеличивают токены → согласовать с `practiceLimitModal` и будущей монетизацией.
- Ephemeris расчёты CPU-local — кэш на (userId, date) в Redis или таблице (позже).

## Регрессии для мониторинга

- Точность натала при неизвестном времени рождения (как CHANI: noon fallback).
- Существующие payloads в `/history` — версионирование `result` schema.