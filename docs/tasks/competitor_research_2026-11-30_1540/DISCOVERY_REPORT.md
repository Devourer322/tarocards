# DISCOVERY_REPORT — конкурентный ландшафт

**Дата:** 2026-11-30  
**Метод:** веб-обзор сервисов 2024–2025, сопоставление с `src/lib/practices.ts`, `INDEX.md`.

---

## 1. Baseline arcana (что уже есть)

| Категория | Расклады / режимы | Примечание |
|-----------|-------------------|------------|
| **Таро** | карта дня, 3 карты, да/нет, отношения, кельтский крест | AI через `resolve-reading.ts`, реплей в истории |
| **Нумерология** | число дня, судьбы, души, личности, совместимость | Текстовые AI-отчёты |
| **Астрология** | сегодня / неделя / месяц, луна, совместимость знаков, **натальная карта** | Натал — текст + расчёт; нет публичного «колеса» как у AstroSitus |
| **Руны** | руна дня, 3, вопрос, 5 рун | Параллельно таро UX |
| **Платформа** | история, профиль, Google/Telegram auth, SSG SEO, Telegram Mini App (в работе) | См. `docs/features/` |

**Позиционирование arcana:** «портал» с AI-толкованием, не маркетплейс живых читателей.

---

## 2. Сегменты конкурентов

### 2.1 AI / self-service таро (веб)

| Сервис | URL (ориентир) | Отличительный функционал |
|--------|----------------|---------------------------|
| HallOfTarot | halloftarot.com | Много раскладов, 12 языков, история + заметки, shuffle ritual |
| Tarotica | start.tarotica.ai | Бесплатная карта дня без лимита, ключевые слова + action list, шаринг |
| Tarotap | (astrology.com affiliate) | «Личности» читателя AI, блог по картам |
| Tarotoo | tarotoo.com | Анимации, journaling + скриншоты, dark mode |
| Tarotic.io | tarotic.io | WebGL shuffle, donation ad-free |
| AiTarot | aitarot.net | Выбор карт вручную, смена колоды, **Markdown export** |
| AitaTarot | aitarot.io | **Чат с follow-up** (лимит на free), опционально натал |
| Astrology.com Daily Tarot | astrology.com/tarot | **Связка карты дня с транзитами дня** |

**Паттерн сегмента:** ритуал (тасовка), библиотека раскладов, экспорт/шаринг, иногда чат-уточнения.

### 2.2 Live-маркетплейсы (таро / psychic)

MysticSense, Purple Garden, Oranum, Keen, Kasamba и др.: видео/чат с человеком, фильтры специализаций, отзывы, trial-кредиты.

**Для arcana:** скорее не прямой конкурент по модели, но пользователи сравнивают «глубину» и доверие.

### 2.3 Веб-астрология / натальные калькуляторы

| Сервис | Функционал сверх «простого гороскопа» |
|--------|--------------------------------------|
| [Tsubobo](https://tsubobo.com/en/chart/) | 15 типов карт: natal, synastry, transit, composite, progressed, solar return… Swiss Ephemeris, без регистрации |
| [Astro Nectar](https://astronectar.com/) | Транзиты, синастрия, композит, **астрокартография**, профили в localStorage |
| [Astrolisa](https://astrolisa.co.uk/) | Профессиональный набор техник, JPL ephemeris, RU/EN, без «скоринга совместимости» |
| [YesAstrology](https://www.yesastrology.com/en/tools) | Орбы, overlay домов, календарь транзитов для пары |
| [AstroSitus](https://astrositus.com/en) | 63 типа карт, много house systems, **скоринг совместимости**, таро в том же аккаунте |

**Паттерн:** интерактивное колесо, переключение слоёв (natal + transit), сохранённые люди/события.

### 2.4 Мобильные гороскоп-приложения

| App | Бесплатный слой | Уникальное |
|-----|-----------------|------------|
| **Co–Star** | Дневной гороскоп по полной карте, **друзья + 7 осей совместимости**, таро дня | Социальный граф, резкий тон |
| **CHANI** | Натал, транзиты, медитации, **journal prompts**, weekly podcast | Контент-ритуалы под лунные фазы |
| **Sanctuary** | Daily scope + таро; платно — live astrologer chat | On-demand человек |
| **The Pattern** | Паттерны личности, циклы (упоминается в сравнениях) | Меньше «зодиакального» языка |

### 2.5 Нумерология

| Сервис | Функционал |
|--------|------------|
| Numerology.com | Core numbers, **personal daily number** после логина |
| Keep Seeing Numbers | Angel numbers 111/222…, personal day, порталы дат |
| LeoLuna | Personal year/month/day, **cosmic timing** (звёзды дней), calendar feed, совместимость |
| Numinaria | Полный портрет, **таро × нумерология fusion**, 9-year forecast, сохранённые люди |

---

## 3. Сводная матрица (фрагмент)

Легенда: ✅ есть у arcana · ◐ частично · ❌ нет · 🌐 часто у конкурентов

| Функция | arcana | Конкуренты (типично) |
|---------|--------|----------------------|
| Мультипрактика в одном продукте | ✅ | ◐ (Astrology.com, Numinaria, Sanctuary) |
| AI-толкование текста | ✅ | ✅ AI-таро сайты |
| Кельтский крест / relationship spread | ✅ | ✅ |
| Колода / shuffle UX | ◐ | ✅ (Tarotic, HallOfTarot) |
| Выбор нескольких колод | ❌ | ✅ AiTarot |
| Чат / уточняющие вопросы к раскладу | ❌ | ✅ AitaTarot |
| Экспорт Markdown/PDF | ❌ | ✅ AiTarot |
| Шаринг результата (OG-карточка) | ◐ | ✅ Tarotica, Numinaria |
| Гороскоп по **знаку** (день/неделя/месяц) | ✅ | ✅ |
| Натал (Солнце/Луна/ASC + AI текст) | ✅ | ✅ |
| **SVG/Canvas колесо** натала | ❌ | ✅ AstroSitus, Tsubobo |
| Синастрия / композит | ❌ | ✅ |
| Транзиты к наталу | ❌ | ✅ Co–Star, CHANI, калькуляторы |
| Solar return / прогрессии | ❌ | ✅ Astrolisa |
| Астрокартография | ❌ | ✅ Astro Nectar |
| Совместимость только Sun-Sun | ✅ `astro-compatibility` | ◐ (лидеры — full chart) |
| Число дня (универсальное) | ✅ | ✅ |
| Personal day от **даты рождения пользователя** | ◐ | ✅ Numerology.com, LeoLuna |
| Personal year / 9-year цикл | ❌ | ✅ LeoLuna, Numinaria |
| Angel numbers / повторяющиеся цифры | ❌ | ✅ Keep Seeing Numbers |
| Fusion таро+нумерология в одном сеансе | ❌ | ✅ Numinaria |
| Ежедневный ритуал + streak | ❌ | ✅ CHANI, Tarotica free daily |
| Несколько сохранённых birth profiles | ❌ | ✅ CHANI (100), Astro Nectar local |
| Live человек-читатель | ❌ | ✅ Sanctuary, Keen |
| Курсы / программы (Saturn Return…) | ❌ | ✅ CHANI paid |

---

## 4. Выводы discovery

1. **arcana уже закрывает «ширину»** (4 дисциплины, разнообразие раскладов) лучше, чем узкие AI-таро сайты.
2. **Глубина астрологии** у отстаёт от калькуляторов и Co–Star/CHANI: нет визуального chart wheel, транзитов, синастрии.
3. **Глубина нумерологии** уступает LeoLuna/Numinaria: нет personal cycles и «календаря удачных дней».
4. **Engagement-слой** (streak, journal, follow-up, share cards) — общий пробел; конкуренты удерживают через ежедневный ритуал.
5. **Дифференциатор arcana**, который стоит усиливать: **единый AI-портал на русском** + история + будущий Telegram; не копировать маркетплейс live-читателей без стратегии.

---

## 5. Источники (для верификации)

- Обзоры AI-таро: [Tarotica — 10 AI sites 2025](https://www.tarotica.ai/10-web-based-ai-tarot-sites-to-explore-in-2025/)
- Астрология-инструменты: [Tsubobo](https://tsubobo.com/en/chart/), [Astro Nectar](https://astronectar.com/), [Astrolisa](https://astrolisa.co.uk/), [AstroSitus](https://astrositus.com/en)
- Приложения: [Universe DMs comparison](https://universedms.com/astrology-apps-compared/), [CHANI App Store](https://apps.apple.com/us/app/chani-your-astrology-guide/id1532791252)
- Нумерология: [LeoLuna numerology](https://leoluna.com/features/numerology), [Numinaria](https://numinaria.com/)