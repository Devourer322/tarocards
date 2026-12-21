# Implementation — i18n full (лендинг, pricing, каталоги)

## Сделано

| Область | Файлы |
|---------|--------|
| Лендинг-секции | `HeroSection`, `ReadingsSection`, `CtaSection`, `CosmicToolsSection`, `FaqSection`, `HowItWorksSection`, `SmarterSection`, `StatsStrip`, `SiteFooter`, `PricingSection` |
| Pricing | `i18n/landing/pricing/*`, `messages.pricing` |
| Модалка практик | `PracticePickerModal` → `messages.landing.practicePicker` + locale practices |
| Каталоги | `NumerologyCatalog`, `AstrologyCatalog`, `RunesCatalog`, `ChineseHoroscopeSection` |
| Footer hrefs | `lib/footer-link-hrefs.ts` |
| Профиль | `birthDate` из `messages.profile` |
| INDEX | раздел **i18n (webapp)** |

## Проверка

- Переключение RU/EN в шапке: лендинг, footer, pricing, модалка практик.
- `npm run lint` / `npm run build` в `webapp/` (локально).

## Волна 2 (продолжение плана)

| Область | Файлы |
|---------|--------|
| UI 19 практик | `i18n/readings/*`, `useReadingScreen`, все `*Reading.tsx` |
| Подготовка AI | `ReadingPreparation`, `lib/reading/preparation.ts` |
| Да/нет вердикт | `getYesNoAnswerLabel(answer, locale)` |
| SEO каталогов | `i18n/metadata/catalog.ts`, страницы каталогов |
| Smoke | `migration-smoke.spec.ts` → `defaultLocale` + `messages` |

## Волна 3 — каталог и AI locale

| Область | Файлы |
|---------|--------|
| Карточки каталога | `i18n/catalog/*`, getters в `*-data.ts`, `getChineseZodiacSigns` |
| Aria flip-карточек | `messages.catalogUi`, `MysticFlipCard` |
| Да/нет fallback | `buildYesNoVerdict(spread, locale)` |
| AI generate | `useAiReadingText` → `locale`, API + `resolveReadingPrompt(..., locale)` |

## Остаток

- Тексты **user/system промптов** в `resolve-reading.ts` (сейчас в основном RU).
- Имена **карт таро** в колоде (`lib/tarot/cards`) — контент, не UI chrome.
- Локализованные `metadata` при переключении языка в cookie (SSG остаётся `defaultLocale`).