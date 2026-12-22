# arcana — Cycle Registry

> Decision history: what was done, why, lessons learned. Updated after each task.

## Format

```
### [date] Brief description
- **Decision**: what was decided
- **Why**: reasoning
- **Changed**: files/systems affected
- **Lesson**: takeaway (if any)
```

---

## 2026-12-22 — Premium / free бейджи (mobile + API)

- **Decision**: SSOT `reading-access-catalog.ts`; `GET /api/readings/access`; daily/weekly по истории `practice`; премиум без бейджей
- **Why**: Прозрачный free vs Plus/Pro; большинство практик premium_only
- **Changed**: webapp readings API, mobile PracticeCategoryScreen / PracticeScreen, docs/tasks/mobile_premium_access_labels_2026-12-22_1546
- **Lesson**: Лимит `availablePractice` заменён продуктово на каталог + daily/weekly; кредиты — legacy для старых сценариев

## 2026-12-22 — Визуалы mobile: bundled assets из web

- **Decision**: Растр (таро, mystic jpg) — копия `webapp/public/` в `mobile/assets/`, `require()` по `cardId`; не загрузка изображений с `API_BASE_URL` и без media API
- **Why**: Офлайн-ready колода, нет зависимости от dev-сервера и cleartext; API оставляем только для id расклада (`resultExtras`)
- **Changed**: `docs/tasks/mobile_reading_visuals_parity_2026-12-22_1133/*` (SOLUTION v2, ADR)
- **Lesson**: «Визуал через API» путало доставку файлов с бизнес-контекстом расклада

## 2026-12-21 — Мобильный клиент React Native CLI

- **Decision**: Каталог `mobile/` (RN CLI, TypeScript); API остаётся в `webapp/`; для native auth — JWT access/refresh + `getSessionUserFromRequest`, web cookies без изменений поведения
- **Why**: Избежать дублирования домена и WebView-оболочки; прецедент внешнего клиента — Telegram Mini App
- **Changed**: `docs/tasks/react_native_mobile_app_2026-12-21_1500/*`, `INDEX.md` (план); реализация — отдельный инкремент
- **Lesson**: Защищённые `/api/*` сейчас только на cookie — mobile блокируется без серверного трека auth

## 2026-12-09 — Базовые и продвинутые расклады на лендинге

- **Decision**: Категория `core` — без входа и без списания кредита; остальные категории — blur до подписки Plus/Pro; `User.subscriptionPlan` в Prisma
- **Why**: Продуктовое разделение free core vs paid depth без ломки остальных практик (tier `standard`)
- **Changed**: `access-tier.ts`, `ReadingsSection`, `AdvancedReadingsBlur`, `user` store, `practices` DB, i18n, `schema.prisma`
- **Lesson**: Биллинг должен позже выставлять `subscription_plan`; до этого тест через БД

## 2026-12-08 — Консолидация репо (волна 6)

- **Decision**: Не merge в `src/`; `webapp` → Next 16.2.10 + Tailwind 4; корневые npm-скрипты делегируют в `webapp`
- **Why**: Один вход для dev/prod; паритет с legacy-стеком без отмены cutover
- **Changed**: `package.json` (корень), `webapp/package.json`, `postcss`, `globals.css` (`@import tailwindcss`), `README.md`
- **Lesson**: TW4 — переходный `@config` на `tailwind.config.ts` до полного `@theme`

## 2026-12-08 — Cutover webapp (волна 5)

- **Decision**: `webapp/` — единственное каноническое приложение (UI + API); legacy `src/` заморожен; SEO/smoke в webapp
- **Why**: Завершён перенос 19 практик; один деплой и origin для Auth
- **Changed**: `webapp` sitemap/robots, `implemented-readings.ts`, Playwright smoke, `docs/legacy/LEGACY_APP.md`, INDEX/MASTER_REFERENCE
- **Lesson**: `AUTH_URL` должен совпадать с фактическим портом `next dev`

## 2026-12-08 — Миграция UI на webapp (план M7)

- **Decision (обновлено)**: Единый Next.js в `webapp/` — UI и Route Handlers `/api/*`; Prisma schema в корне, второй generator `client_webapp` → `webapp/node_modules/.prisma/client`; legacy корень до cutover (волна 5)
- **Why**: Один процесс dev, нет ECONNREFUSED на proxy `:3001`; Auth cookie на одном origin
- **Decision (исходный план)**: proxy на корневой backend — отменён по запросу продукта

## 2026-12-08 — Миграция UI на webapp (план M7, архив)

- **Decision**: Оставить API/Prisma/Auth в корневом `app`; proxy/rewrites
- **Why**: webapp уже содержит новый визуал; разные Next 15/16
- **Changed**: `docs/tasks/webapp_frontend_migration_2026-12-08_1145/*`, `INDEX.md` (секция Frontend)
- **Lesson**: Cookie Auth.js требует согласования `AUTH_URL` с публичным origin webapp до волны 0

## 2026-11-30 — Telegram Mini App MVP (auth)

- **Decision**: Вход в TMA через NextAuth Credentials `telegram` + серверная валидация `initData`; Google скрыт в WebView
- **Why**: Поле `telegramId` было без потока; OAuth Google в WebView ненадёжен; план M7 `docs/tasks/telegram-mini-app_2026-11-30_1202`
- **Changed**: `src/lib/telegram/*`, `src/lib/auth/*`, `src/auth.ts`, `TelegramWebAppProvider`, `AuthModal`, env templates, `docs/features/telegram-mini-app.md`
- **Lesson**: Для TMA нужны и server token, и `NEXT_PUBLIC_TELEGRAM_MINI_APP_ENABLED=true`; без HTTPS BotFather не привязать

## 2026-11-26 — Project Initialization

- **Decision**: Initialize arcana with M7 methodology
- **Why**: Systematic approach to development with built-in memory and quality gates
- **Changed**: Created project structure, memory bank, reference files, cursor rules
- **Lesson**: Starting point — all reference files need to be populated as the project evolves

*Initialized: 2026-11-26T19:04:46.611Z*
