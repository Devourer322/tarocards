# arcana — Index

> Project navigation map. Read before any task.
> Details: MASTER_REFERENCE.md | Patterns: CODING_STANDARDS.md | History: CYCLE_REGISTRY.md

## What is this

Веб-приложение для таро, рун, астрологии и нумерологии с AI-интерпретациями

**Stack:** Next.js, TypeScript, React, Prisma, NextAuth, OpenAI
**Domain:** spirituality / divination

## Project Structure

```
arcana/
├── INDEX.md              ← You are here
├── MASTER_REFERENCE.md   ← Full architecture
├── CODING_STANDARDS.md   ← Code conventions
├── CYCLE_REGISTRY.md     ← Decision history
├── prisma/               ← DB schema (shared)
├── webapp/               ← **Primary app** (UI + /api)
├── src/                  ← Legacy UI (frozen) — docs/legacy/LEGACY_APP.md
├── docs/                 ← Documentation & M7 tasks
└── .m7/                  ← M7 runtime data (git-ignored)
```

## Rendering

- **SSG + SEO:** `/`, каталоги `/numerology`, `/runes`, `/astrology`, `/horoscope`, legal **`/privacy`**, `/refunds`, `/content-safety`, `/terms`, `/disclaimer`, **`/account/delete`** — `webapp/src/app/sitemap.ts`
- **CSR / private:** `/profile`, `/history`, `/history/[id]` (`noindex`)

## Auth / Env

- Шаблон: `docs/env.local.template` → **`webapp/.env.local`**
- Google OAuth (Console + dev-вход): `docs/features/google-oauth-local.md`
- Auth env: `docs/features/auth-environment.md`
- Telegram Mini App: `docs/features/telegram-mini-app.md`
- Локальный запуск: `webapp/README.md`

## Product

- Миграция legacy → webapp (завершены волны 0–5): `docs/tasks/webapp_frontend_migration_2026-12-08_1145/README.md`
- Конкурентный ресёрч: `docs/tasks/competitor_research_2026-11-30_1540/README.md`
- **RU-аудитория и OpenAI (план):** [`docs/tasks/ru_audience_openai_access_2026-12-23_2005/README.md`](./docs/tasks/ru_audience_openai_access_2026-12-23_2005/README.md) — AI только на сервере; edge в РФ для пользователей, не для клиентского OpenAI

## Frontend (canonical)

| Путь | Назначение |
|------|------------|
| `webapp/` | Лендинг, 19 практик, API, auth, история |
| `src/` | Legacy RU UI — не развивать |

## i18n (webapp)

- **По умолчанию:** `webapp/src/i18n/locales.ts` → `defaultLocale: "ru"`
- **Сообщения:** `webapp/src/i18n/messages.ts` (header, auth, profile, history, `landing`, `practices`, `pricing`, `readingsUi`)
- **Экраны практик (19):** `webapp/src/i18n/readings/` + хук `useReadingScreen(readingId)`
- **SEO каталогов (default RU):** `webapp/src/i18n/metadata/catalog.ts`
- **Контент каталогов (карточки):** `webapp/src/i18n/catalog/` + `getNumerologyCards` / `getAstrologyCards` / `getRunesCards` / `getChineseZodiacSigns(locale)`
- **AI fallback:** `locale` в `POST /api/readings/generate` и `useAiReadingText`
- **Лендинг:** `webapp/src/i18n/landing/{en,ru}.ts`, категории раскладов — `build-reading-categories.ts`
- **Тарифы:** `webapp/src/i18n/landing/pricing/` (планы, compare-таблица, UI-строки)
- **Практики:** `webapp/src/i18n/practices/copy.ts`; хелперы — `webapp/src/lib/practices.ts` (`getPracticeReadings`, `getPracticeTabs`)
- **Клиент:** `I18nProvider` + `useI18n()`; переключатель языка в `SiteHeader`
- **Задача / отчёт:** `docs/tasks/i18n_full_2026-12-08_1805/`

## Tests (webapp)

- Smoke (19 practices): `cd webapp && npm run test:smoke`
- Visual: `npm run test:visual`

## Monorepo

Корневые `npm run dev|build|start` → **`webapp/`**. См. [README.md](./README.md).

## Mobile (React Native CLI, в разработке)

- План и цикл M7: [`docs/tasks/react_native_mobile_app_2026-12-21_1500/README.md`](./docs/tasks/react_native_mobile_app_2026-12-21_1500/README.md)
- Клиент: **`mobile/`** (React Native 0.89, **`com.arkana`**, бренд **Arkana** / **Аркана**) — package / bundle id; `npm run mobile:sync-assets` (колода из `webapp/public/tarot`), `mobile:start` / `mobile:android` / **`mobile:ios`** / `mobile:apk` (debug) / **`mobile:aab:release`** (Play) / `mobile:apk:release` (sideload); бренд-иконки: `npm run brand:sync-icons` (источник `webapp/public/assets/brand/icon-source.jpg`); **4 вкладки** (таро / нум / астр / руны), в шапке **Войти** или профиль; история из профиля — [`mobile_landing_nav_2026-12-21_1808`](./docs/tasks/mobile_landing_nav_2026-12-21_1808/README.md)
- **iOS-сборка после clone:** [`mobile_ios_build_2026-12-25_2341`](./docs/tasks/mobile_ios_build_2026-12-25_2341/README.md)
- Бэкенд: Route Handlers + `POST /api/readings/context` (сборка расклада на сервере), `GET /api/astrology/birth-cities`
- Auth: Bearer JWT — `/api/mobile/auth/*`; по умолчанию **гость** (`POST .../guest`), Google в профиле (привязка)
- **19 практик** на Home — см. [WAVE2_COMPLETE.md](./docs/tasks/react_native_mobile_app_2026-12-21_1500/WAVE2_COMPLETE.md)
- **Визуалы практик (таро/руны/нум/астро)** — [`mobile_reading_visuals_parity_2026-12-22_1133`](./docs/tasks/mobile_reading_visuals_parity_2026-12-22_1133/README.md)
- **Премиум / free бейджи и лимиты** — `GET /api/readings/access`, бейдж **Plus**; IAP только Plus (1/3/6/12 мес.): [`mobile_plus_only_billing_2026-12-27_2015`](./docs/tasks/mobile_plus_only_billing_2026-12-27_2015/README.md), ранее [`mobile_premium_access_labels_2026-12-22_1546`](./docs/tasks/mobile_premium_access_labels_2026-12-22_1546/README.md)
- **Обязательный онбординг** (дата/время, имя, профиль, карта дня) — [`mobile_onboarding_2026-12-23_1407`](./docs/tasks/mobile_onboarding_2026-12-23_1407/README.md), `PATCH /api/users/me`, `OnboardingScreen`
- **Apple + Google sign-in** — [`profile_apple_signin_2026-12-28_2345`](./docs/tasks/profile_apple_signin_2026-12-28_2345/README.md): mobile iOS профиль (оба провайдера), `POST /api/mobile/auth/apple`; webapp — только Google (фаза 2)
- **In-app подписки Plus** — [`mobile_iap_premium_2026-12-23_1850`](./docs/tasks/mobile_iap_premium_2026-12-23_1850/README.md), экран `Premium`, `react-native-iap`, `POST /api/mobile/billing/verify`; **настройка Google Play Subscriptions:** [`google_play_subscriptions_setup_2026-12-27_2035`](./docs/tasks/google_play_subscriptions_setup_2026-12-27_2035/README.md); **release-подпись AAB:** [`google_play_release_signing_2026-12-27_2055`](./docs/tasks/google_play_release_signing_2026-12-27_2055/README.md)

## Infra

- **VPS arkanaru** (`185.77.136.89`): `ssh arkanaru`; прод-домен **arkanataro.duckdns.org** — [`webapp_deploy_duckdns_2026-12-25_1249`](./docs/tasks/webapp_deploy_duckdns_2026-12-25_1249/README.md); SSH — [`ssh_arkanaru_2026-12-24_2032`](./docs/tasks/ssh_arkanaru_2026-12-24_2032/README.md); скрипты — `scripts/deploy/arkanaru/`

## GitHub / Pages

- Игнор для публикации: [`.gitignore`](./.gitignore)
- Статический превью (CI): [docs/github-pages.md](./docs/github-pages.md), workflow [`.github/workflows/deploy-github-pages.yml`](./.github/workflows/deploy-github-pages.yml)
- Задача M7: [docs/tasks/github_prepare_2026-12-21_1315/README.md](./docs/tasks/github_prepare_2026-12-21_1315/README.md)

*Updated: 2026-12-08 — wave 6 stack alignment (Next 16, TW4 in webapp)*