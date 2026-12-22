# SOLUTION_PLAN

## Рекомендуемая IA: 3 вкладки + сегмент из 4

```
┌─────────────────────────────────┐
│ [logo] Аркана          [Войти]  │  ← общий header
├─────────────────────────────────┤
│                                 │
│   (контент активной вкладки)    │
│                                 │
├─────────────────────────────────┤
│  🏠 Главная │ ✨ Практики │ 📜 История │
└─────────────────────────────────┘
```

### 1. Главная (`HomeLandingScreen`)

Визуальный паритет с web (без Playwright — ручной чеклист):

- Badge + заголовок + subtitle из `webapp` landing RU (фаза 1: копия строк в `mobile/src/i18n` или общий пакет позже).
- Две CTA: «Бесплатный расклад» → `Practice` `tarot-general` / `tarot-three`; «Гороскоп» → сегмент «Практики» + астрология или `astro-today`.
- `HeroTarotFan` — RN: 3 `Image` с локальными assets (или remote CDN после basePath fix на web не влияет).
- Блок readings: карточки-сценарии как `ReadingScenarioButton` (thumb + title), только **basic tier** без blur; premium — бейдж Plus.

Скролл одной колонкой, фон `#0a0118` + radial gradients (StyleSheet / `LinearGradient`).

### 2. Практики (`PracticeCatalogScreen`)

- **Segmented control** (4 chip): Таро | Нумерология | Астрология | Руны — символы как в `getPracticeTabs` (♇ ◈ ☉ ᚠ).
- Список раскладов выбранной категории — текущий `HomeScreen` body, но с карточками плотнее и превью где есть asset mapping.
- Deep link с главной: `navigation.navigate('MainTabs', { screen: 'Practices', params: { category: 'astrology' } })`.

### 3. История

Без изменений по смыслу (`HistoryScreen`).

### Шапка

- На всех вкладках MainTabs: `headerLeft` — мини-логотип + «Аркана»; `headerRight` — `ProfileHeaderButton` (гость = золотая pill **Войти**, как на скрине web).
- Профиль остаётся **stack** (`Profile`), не вкладка — освобождает слот в tab bar.

---

## Альтернатива: 4 вкладки внизу

| Tab | Содержимое |
|-----|------------|
| Таро | Каталог 5 таро + опционально урезанный hero только здесь |
| Нумерология | 5 практик |
| Астрология | 6 практик |
| Руны | 3 практики |

**Плюсы:** один тап до домена, 1:1 с mental model «4 сервиса».  
**Минусы:** нет отдельной «лендинг»-вкладки — hero придётся дублировать или показывать только при первом запуске; **История** уедет в профиль/иконку — хуже discoverability; на узких экранах 4 подписи теснее 3.

**Когда выбрать 4:** если аналитика покажет, что пользователи почти не скроллят главную web и сразу идут в каталог домена.

---

## Реализация (волна UI)

1. `navigation/types.ts` — `MainTabParamList`: `Home` | `Practices` | `History`; params `category?`.
2. Экраны: `HomeLandingScreen`, рефактор `HomeScreen` → `PracticeCatalogScreen`.
3. Компоненты: `LandingHero`, `ReadingScenarioCard`, `PracticeCategorySegment`, `AppHeaderBrand`.
4. Assets: `mobile/assets/` mirror ключевых webp из `webapp/public/assets/tarot/`.
5. Визуальная сверка со скрином Pages после деплоя ассетов.