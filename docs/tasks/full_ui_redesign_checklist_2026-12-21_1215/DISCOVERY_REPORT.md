# DISCOVERY — чеклист полной смены дизайна (webapp)

Канонический UI: **`webapp/`** (см. [INDEX.md](../../../INDEX.md)).  
Legacy **`src/`** — заморожен; при полном редизайне не трогать, кроме переноса недостающих токенов в webapp.

## Слои (снизу вверх)

| Слой | Зачем менять |
|------|----------------|
| Design tokens | Один раз меняет «космический золотой» стиль на весь продукт |
| Глобальный хром | Фон, шрифты, header/footer на каждой странице |
| Визуальные «движки» карт | Руны, таро, каталоги flip-card |
| Экраны 19 практик | Одинаковые паттерны кнопок/панелей дублируются |
| Статика + бренд | JPG/WebP колоды и каталогов |
| Валидация | Visual/smoke после смены пикселей |

---

## 1. Design system (обязательно первым)

| Путь | Что здесь |
|------|-----------|
| `webapp/src/app/globals.css` | CSS‑переменные (`--background`, `--foreground`), utility `.btn-gold`, `.panel-card`, `.mystic-border`, `.mystic-card-glyph-face`, hardcoded hex |
| `webapp/tailwind.config.ts` | `cosmic.gold`, `fontFamily`, keyframes (`float-slow`, `constellation-*`), breakpoints |
| `webapp/src/app/layout.tsx` | Подключение шрифтов (`dm-sans`, `cinzel`, `playfair`), `className` body, `CosmicBackdrop` |
| `webapp/src/app/fonts/` | WOFF2 файлы — замена при смене типографики |
| `src/app/globals.css` (legacy) | Полная палитра `@theme inline`: `purple-deep`, `gold-light`, `purple-glow` — **часть классов в webapp ссылается на эти имена, но токены в webapp/globals не полные**; при редизайне свести в один `globals.css` webapp |

**Поиск хвостов:** по репозиторию `webapp/src` — `#D4A574`, `#B8863C`, `#050010`, `rgba(123,63,191`, `text-gold`, `mystic-border`, `purple-deep`, `gold-light`.

---

## 2. Глобальный фон и оболочка

| Путь | Роль |
|------|------|
| `webapp/src/components/landing/CosmicBackdrop.tsx` | Fixed фон: звёзды + декоративные карты таро по краям |
| `webapp/src/lib/backdrop-stars.ts` | Координаты/данные звёзд для backdrop |
| `webapp/src/components/landing/SiteHeader.tsx` | Навигация, переключатель языка |
| `webapp/src/components/landing/SiteFooter.tsx` | Подвал |
| `webapp/src/components/providers/AppProviders.tsx` | Глобальные оверлеи практик |

---

## 3. Руны — каталог (SEO `/runes`)

| Путь | Роль |
|------|------|
| `webapp/src/app/runes/page.tsx` | Layout страницы каталога |
| `webapp/src/components/catalog/RunesCatalog.tsx` | Сборка секции |
| `webapp/src/components/mystic-catalog/MysticCatalogSection.tsx` | Сетка, типографика заголовка |
| `webapp/src/components/mystic-catalog/MysticFlipCard.tsx` | Flip‑карта (лицо/оборот, perspective, focus ring) |
| `webapp/src/components/mystic-catalog/StylizedStarPattern.tsx` | SVG созвездия на обороте |
| `webapp/src/lib/runes-data.ts` | Glyph Unicode + `buildStarPattern` (без картинок) |
| `webapp/src/lib/star-pattern.ts` | Генерация паттерна для flip |
| `webapp/src/i18n/catalog/runes-{ru,en}.ts` | Тексты на карточках (не дизайн, но влияет на переносы) |

**Если руны станут иллюстрациями:** расширить `MysticCatalogCard.imageSrc` + положить файлы в `public/assets/mystic/runes/` + обновить `webapp/src/lib/assets.ts`.

---

## 4. Руны — интерактивные расклады (оверлеи)

| Путь | Роль |
|------|------|
| `webapp/src/components/runes/RuneStoneVisual.tsx` | **Главный визуал камня** (SVG градиенты, framer-motion, фазы) |
| `webapp/src/components/runes/DailyRuneReading.tsx` | UI экрана «руна дня» |
| `webapp/src/components/runes/ThreeRuneReading.tsx` | Три камня |
| `webapp/src/components/runes/QuestionRuneReading.tsx` | Вопрос + камень |
| `webapp/src/components/reading/ReadingPreparation.tsx` | Прелоадер для `practice === "runes"` (fallback камень) |
| `webapp/src/components/home/HomeTarotOrchestrator.tsx` | Маршрутизация оверлеев всех практик |
| `webapp/src/i18n/readings/screens-{ru,en}.ts` | Заголовки/подписи экранов рун |

Доменная логика (не дизайн): `webapp/src/lib/runes/*.ts`, `webapp/src/lib/practices/results/runes.ts`.

---

## 5. Таро — карты и колода

| Путь | Роль |
|------|------|
| `webapp/public/tarot/*.jpg` | **Полная колода** (~78 лиц + `CardBacks.jpg`) |
| `webapp/public/assets/tarot/` | Рубашка webp, сценарии лендинга, превью major |
| `webapp/src/lib/tarot/cards.ts` | Пути `image: "/tarot/..."` к каждой карте |
| `webapp/src/lib/assets.ts` | Централизованные пути бренда/таро/mystic |
| `webapp/src/components/tarot/TarotCardVisual.tsx` | Flip лицо/рубашка, border, glow |
| `webapp/src/components/tarot/*Reading.tsx` | 6 раскладов (сетки, анимации) |
| `webapp/src/components/tarot/TarotDailyReplay.tsx` | Повтор карты дня |
| `webapp/src/components/landing/HeroTarotFan.tsx` | Веер карт на лендинге |
| `webapp/src/components/landing/ReadingScenarioButton.tsx` | Превью сценариев |

---

## 6. Прочие «карточные» каталоги и практики

| Область | Ключевые файлы |
|---------|----------------|
| Нумерология каталог | `NumerologyCatalog.tsx`, `numerology-data.ts`, `public/assets/mystic/numerology/*.jpg` |
| Астрология каталог | `AstrologyCatalog.tsx`, `astrology-data.ts`, `public/assets/mystic/astrology/*.jpg` |
| Китайский зодиак | `ChineseHoroscopeSection.tsx`, `public/assets/horoscope/chinese-zodiac/*.jpg`, `globals.css` `.horoscope-card-art` |
| Нумерология расклады | `webapp/src/components/numerology/*Reading.tsx` |
| Астрология расклады | `webapp/src/components/astrology/*Reading.tsx`, `NatalChartVisual.tsx`, `MoonPhaseVisual.tsx`, `ConstellationVisual.tsx` |

Общий каркас экрана практик: `useReadingScreen`, повторяющиеся `mystic-border` / CTA‑кнопки в каждом `*Reading.tsx`.

---

## 7. Лендинг и маркетинг

`webapp/src/components/landing/` — HeroSection, ReadingsSection, PricingSection, FaqSection, CosmicToolsSection, HowItWorksSection, SmarterSection, CtaSection, StatsStrip, AdvancedReadingsBlur, ScrollReveal.

Тексты/структура: `webapp/src/i18n/landing/`, `webapp/src/lib/landing-data.ts`.

---

## 8. Auth, профиль, история, модалки

| Путь |
|------|
| `webapp/src/components/auth/AuthModal.tsx`, `PracticeLimitModal.tsx`, `SubscriptionUpsellModal.tsx` |
| `webapp/src/app/profile/ProfilePageClient.tsx`, `webapp/src/components/profile/*` |
| `webapp/src/app/history/*`, `PracticeHistoryList.tsx` |
| `webapp/src/components/ui/PracticePickerModal.tsx` |
| `webapp/src/app/sign-in/SignInPageClient.tsx` |

---

## 9. Бренд и метаданные

| Путь |
|------|
| `webapp/public/assets/brand/logo.png`, `preview.png` |
| `webapp/src/app/layout.tsx` → `openGraph.images` |
| `webapp/scripts/download-assets.mjs` — если ассеты качаются скриптом |

---

## 10. Анимация и motion

- **framer-motion** — `RuneStoneVisual`, `TarotCardVisual`, `ReadingPreparation`, многие `*Reading.tsx`
- Keyframes в `tailwind.config.ts`
- `StylizedStarPattern` + `animate-constellation-line`

---

## 11. Тесты и регрессии

| Путь | Действие после редизайна |
|------|---------------------------|
| `webapp/tests/e2e/landing-visual.spec.ts` | Обновить снапшоты / пороги |
| `npm run test:visual`, `npm run test:smoke` (см. INDEX.md) | Прогон 19 практик |

---

## 12. Что **не** является дизайном (не путать при «полной смене вида»)

- `webapp/src/app/api/**`, Prisma, NextAuth
- `webapp/src/lib/ai/**`, промпты интерпретаций
- `webapp/src/lib/runes/runes.ts` и аналоги — данные рун, не SVG
- i18n тексты — только если меняется tone/voice, не layout

---

## Рекомендуемый порядок работ

1. Токены + шрифты + `globals.css` / `tailwind.config.ts`
2. Header, footer, backdrop, кнопки (`.btn-gold`, `.btn-ghost`)
3. `MysticFlipCard` + каталоги (руны/num/astro) — единый шаблон карточки
4. `RuneStoneVisual` + `TarotCardVisual` — «герои» продукта
5. Массовая зачистка inline‑цветов в `*Reading.tsx` или вынос в shared layout‑компонент
6. Замена `public/**` ассетов
7. Visual/smoke тесты

---

*Создано: 2026-12-21. Session M7: task_составить-справочный-список-сл_0793*