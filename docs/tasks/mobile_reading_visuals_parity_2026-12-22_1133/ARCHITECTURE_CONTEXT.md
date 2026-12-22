# ARCHITECTURE_CONTEXT — визуалы практик

**Task ID:** `cycle_mobile-app-parity-we_448991`  
**Date:** 2026-12-22  
**Phase:** ARCHITECTURE

---

## Текущая архитектура (as-is)

```mermaid
flowchart TB
  subgraph webapp_web [webapp Browser]
    ORCH[HomeTarotOrchestrator / reading overlays]
    VIS[TarotCardVisual, RuneStoneVisual, SVG astrology]
    LIB[@/lib/tarot, runes, numerology, astrology]
    PUB[(public/tarot + public/assets)]
    ORCH --> VIS
    VIS --> LIB
    VIS --> PUB
  end

  subgraph mobile_app [mobile RN]
    PS[PracticeScreen]
    API[api/client.ts]
    PS --> API
  end

  subgraph backend [webapp API]
    CTX[POST /api/readings/context]
    GEN[POST /api/readings/generate]
    BUILD[build-reading-context.ts]
    CTX --> BUILD
  end

  API --> CTX
  API --> GEN
  PS -->|только text| UserM[Пользователь mobile]
  ORCH --> UserW[Пользователь web]
```

---

## Целевая архитектура (to-be)

```mermaid
flowchart TB
  subgraph backend2 [webapp]
    BUILD2[build-reading-context — cardId only]
    PUB[(public/tarot)]
  end

  subgraph mobile2 [mobile]
    SYNC[sync-reading-assets from webapp/public]
    BUNDLE[(mobile/assets/readings/tarot)]
    MAP[cardId to require map]
    PS2[PracticeScreen]
    RV[ReadingResultPanel]
    TC[TarotCardImage local]
    RS[RuneGlyph]
    AST[AstrologyVisuals RN]
    SYNC --> BUNDLE
    BUNDLE --> MAP
    PS2 --> RV
    RV --> TC & RS & AST
    MAP --> TC
  end

  PUB --> SYNC
  PS2 --> BUILD2
  BUILD2 -->|resultExtras.cardId| RV
```

---

## Границы ответственности

| Слой | Ответственность |
|------|-----------------|
| `build-reading-context` | Детерминированный расклад + **полный** `resultExtras` для всех 19 id, включая daily/moon |
| Shared resolver | `cardId` → `{ imagePath, name }`; `resolveOriginUrl(path, API_BASE_URL)` |
| mobile `ReadingResultPanel` | Рендер по `readingId` + payload |
| webapp `public/` | Единый origin для raster в dev/prod |

---

## Переиспользование vs портирование

| Web артефакт | Стратегия для mobile |
|--------------|---------------------|
| `lib/tarot/cards.ts` (metadata) | Вынести в `packages/reading-core` или дублировать JSON map через API |
| Framer-motion flip | `react-native-reanimated` или статичный front/back v1 |
| `RuneStoneVisual` | RN Text + стилизованный View (symbol) |
| `MoonPhaseVisual` / constellation | `react-native-svg` порт упрощённых путей |
| `ASSETS.mystic.*` | Absolute URL + те же id, что в каталоге i18n |

---

## Конфигурация

- `mobile/src/config/env.ts` — `API_BASE_URL` уже есть; расширить хелпером `mediaUrl(relativePath)`.
- Android cleartext: для `http://10.0.2.2:3000` уже документировано в `mobile/README.md`.

---

**Status:** ARCHITECTURE COMPLETE — переход к SOLUTION