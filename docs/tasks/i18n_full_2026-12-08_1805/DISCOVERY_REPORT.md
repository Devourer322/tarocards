# Discovery — полный i18n UI (RU default)

## Цель

Весь пользовательский интерфейс `webapp/` через словари `messages` с EN/RU; язык по умолчанию — русский.

## Состояние до задачи

- Часть экранов уже на i18n (header, auth, profile, history).
- Лендинг и каталоги тянули тексты из `lib/landing-data.ts` и хардкода в компонентах.
- `PracticePickerModal` — русский хардкод при EN locale.

## Решение

- Расширить `LandingMessages` и вынести копирайт в `landing/en.ts` + `landing/ru.ts`.
- Перевести секции лендинга на `useI18n()`.
- Вынести pricing в `i18n/landing/pricing/`.
- Каталоги — client-обёртки с props из `messages.landing.catalog`.
- `defaultLocale: "ru"` в `locales.ts`.

## Вне scope (остаток)

- Формы отдельных практик (астрология/нумерология readings) — смешанный RU/EN в полях «Дата рождения» и т.д.
- SEO `metadata` страниц каталогов — пока EN (SSG).
- Названия знаков/рун на карточках каталога — данные из `*-data.ts`, не словарь UI.

## Риски

- Smoke-тесты с английскими строками кнопок — сверить с `messages` при `defaultLocale: ru`.
- Footer hrefs зафиксированы в `footer-link-hrefs.ts` — при смене порядка ссылок в `landing.footer.columns` нужна синхронизация.