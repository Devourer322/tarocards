# SOLUTION_PLAN — roadmap идей (не имплементация)

**Дата:** 2026-11-30  
**Формат:** приоритеты P0–P3, оценка усилия S/M/L

## Принцип отбора

- Сохраняем DNA arcana: **AI + самообслуживание + RU-аудитория**.
- Предпочитаем фичи, **переиспользующие профиль и историю**.
- «Профессиональная астрология» — поэтапно, чтобы не превратить продукт в Astrolisa-клон без UX.

---

## P0 — высокий эффект / заметный gap

| # | Идея | Конкурентный референс | Effort | Заметки |
|---|------|----------------------|--------|---------|
| 1 | **Профиль рождения** в аккаунте (дата, время, город, TZ) | CHANI, Co–Star, Numerology.com | M | Питает натал, personal day, транзиты |
| 2 | **Персональное число дня** (birth + calendar), не только универсальное `num-daily` | Numerology.com, LeoLuna | S | Логика расчёта без AI |
| 3 | **Транзиты к наталу «на сегодня»** (топ-3 аспекта + AI резюме) | Co–Star, Tsubobo | M | Можно начать с упрощённого эфемерида |
| 4 | **Шаринг расклада** — карточка для соцсетей / TG | Tarotica, Numinaria | S | OG image или canvas export |
| 5 | **Связка «карта дня + астродень»** один экран | Astrology.com | S | Композитный виджет на главной / после daily tarot |
| 6 | **1–3 follow-up вопроса** к сохранённому раскладу | AitaTarot | M | Лимит на free user |

---

## P1 — дифференциация и удержание

| # | Идея | Референс | Effort |
|---|------|----------|--------|
| 7 | **SVG-колесо натальной карты** + клик по планете → короткая справка | AstroSitus, Astro Nectar | L |
| 8 | **Синастрия** (2 профиля) — текст + ключевые аспекты | YesAstrology, Tsubobo | M |
| 9 | **Совместимость нумерологическая 2.0** — Expression + Life Path пары | Numinaria | S |
| 10 | **Тон AI** («мягкий / прямой / поэтичный») | Tarotap personalities | S | Параметр в промпте |
| 11 | **Экспорт** Markdown текста расклада | AiTarot | S |
| 12 | **Ежедневный ритуал**: streak, напоминание (email / Telegram bot) | CHANI, Tarotica | M |
| 13 | **Journal prompt** после расклада (сохранять в Practice note) | CHANI | M | Поле `userNote` в БД |
| 14 | **Доп. расклады таро**: Career, Decision, Horseshoe | HallOfTarot | S–M | Новые `practiceId` |
| 15 | **Выбор колоды** (Rider-Waite vs alternate art) | AiTarot | M | Ассеты + i18n имён |

---

## P2 — глубина для power users

| # | Идея | Референс | Effort |
|---|------|----------|--------|
| 16 | Composite chart | AstroSitus | M |
| 17 | Solar return (годовой) + AI обзор | Astrolisa, CHANI paid | M |
| 18 | Personal year / 9-year forecast (нумерология) | LeoLuna, Numinaria | M |
| 19 | **Fusion session**: таро-расклад с учётом Life Path | Numinaria | M |
| 20 | Лунные ритуалы / медитации (аудио или текст) | CHANI | M |
| 21 | Angel numbers / «что значит 222» | Keep Seeing Numbers | S | SEO-страницы SSG |
| 22 | Улучшенный shuffle (анимация, cut deck) | Tarotoo, Tarotic | M |

---

## P3 — стратегические / отдельные решения

| # | Идея | Комментарий |
|---|------|-------------|
| 23 | Live-читатели (чат/видео) | Другая операционная модель |
| 24 | Астрокартография на карте мира | L, niche |
| 25 | Electional / Horary | Профессиональная астрология |
| 26 | Мультиязычность 12+ | HallOfTarot — только если есть трафик |
| 27 | Платные отчёты PDF 40+ стр | Numinaria — production pipeline |

---

## Рекомендуемая «волна 1» (3 спринта, концептуально)

```mermaid
flowchart LR
  A[Birth Profile] --> B[Personal Day Number]
  A --> C[Transit Today AI]
  D[Daily Tarot] --> E[Combined Daily Briefing]
  F[History] --> G[Share + Markdown Export]
  F --> H[Follow-up Chat limited]
```

**Не делать в волне 1:** полный Astrolisa-набор, маркетплейс, astrocartography.

---

## Что сознательно не копировать

- Агрессивный социальный граф Co–Star (если нет viral-стратегии).
- Починолинейные live psychic маркетплейсы.
- Paywall на каждый второй расклад без ясной ценности (у arcana уже modal лимита — важно не ухудшить free tier относительно Tarotica daily).

---

## Adversarial Review

### Counter-arguments

1. **«Лучше углубить только таро, чем размазать на астрологию как Astrolisa»** — эфемериды и колёса съедают спринты, а пользователь arcana приходит за быстрым AI-ответом.
2. **«Birth profile снизит конверсию»** — лишняя форма до первого «вау»-момента; конкуренты без регистрации (Tsubobo) выигрывают воронку.
3. **«Follow-up чат дублирует новый расклад»** — дорого и может размыть позиционирование «один чёткий ответ».

### Rebuttal

1. P0 транзиты — **текст + 3 аспекта**, без SVG wheel на старте; астрология уже в продукте (`astro-natal`).
2. Birth profile — **после** первого сохранённого расклада, optional; локальный ввод в сеансе остаётся.
3. Follow-up — жёсткий лимит (1–3), привязка к сохранённому practice, не замена бесконечного чата.

### Reframing check

Не переоцениваем «нам нужно 63 типа карт»: в roadmap P3 явно отложено. Премисса «RU AI-портал шире конкурентов» — **ASSUMED**, валидируется метриками birth profile / DAU после P0.