# Solution plan — i18n

1. Централизовать копирайт лендинга в `LandingMessages` (EN/RU).
2. Перевести все landing-компоненты на `useI18n()`.
3. Вынести pricing в отдельный модуль `messages.pricing`.
4. Каталоги — client components + `messages.landing.catalog`.
5. Документировать в `INDEX.md` и M7 task folder.

Оставить `landing-data.ts` как источник compare EN и типов `ReadingCategory` до полной декомиссии.