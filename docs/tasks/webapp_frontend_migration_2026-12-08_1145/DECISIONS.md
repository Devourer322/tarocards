# Принятые решения (2026-12-08)

| Вопрос | Решение |
|--------|---------|
| Локаль UI | **Двуязычность:** новый фронтенд webapp остаётся базой; добавить i18n и переключатель языка (RU + EN) |
| Деплой Auth | **Единый Next.js в `webapp`:** UI и `/api/*` в одном процессе |
| Backend | Перенесён в `webapp` (Prisma schema: `../prisma/schema.prisma`) |
| Scope практик | 19 `practiceId` arcana; slug aitarot-клона — backlog |
| Волна 6 merge | **Не** сливать в `src/`; Next 16 + Tailwind 4 в `webapp`, корневые npm-скрипты → webapp |

## i18n (направление для волны 0–1)

- Библиотека: `next-intl` или встроенный App Router i18n (уточнить на старте волны 0 с версией Next 15 webapp).
- Источник строк: legacy RU из `practices.ts` + существующий EN из `landing-data.ts`.
- Переключатель: заменить disabled-кнопку Languages в `SiteHeader`.
- AI-тексты: язык промптов в `resolve-reading.ts` — отдельная задача (параметр locale в API или Accept-Language).