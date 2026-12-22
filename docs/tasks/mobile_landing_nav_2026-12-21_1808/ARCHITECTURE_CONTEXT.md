# ARCHITECTURE_CONTEXT

```mermaid
flowchart TB
  subgraph tabs [MainTabs]
    H[HomeLandingScreen]
    P[PracticeCatalogScreen]
    Hi[HistoryScreen]
  end
  Stack[Root Stack]
  tabs --> Stack
  Stack --> Profile[ProfileScreen]
  Stack --> Practice[PracticeScreen readingId]
  H -->|CTA| Practice
  P -->|row tap| Practice
```

Эталоны web:

- `webapp/src/components/landing/HeroSection.tsx`
- `webapp/src/components/landing/HeroTarotFan.tsx`
- `webapp/src/components/landing/ReadingsSection.tsx`
- `webapp/src/i18n/landing/build-reading-categories.ts`

Данные практик mobile уже синхронны: `mobile/src/practices/practice-catalog.ts` ↔ web `implemented-readings`.