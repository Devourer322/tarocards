# Architecture — i18n catalog & AI locale

## Слои

```
messagesByLocale
  ├── landing, practices, pricing, readingsUi  (UI chrome)
  ├── catalogUi                                (aria flip cards)
  └── …

i18n/catalog/{numerology,astrology,runes,chinese}-{en,ru}.ts
  └── getters: get*CatalogCopy(locale)

lib/*-data.ts
  └── get*Cards(locale)  — структура (id, glyph, assets) + copy

Client: useI18n().locale → catalog pages + MysticFlipCard

AI: useAiReadingText → POST { readingId, context, locale }
  → generateReadingText → resolveReadingPrompt(..., locale)
  → fallbacks (yes/no verdict) на locale; промпты пока RU
```

## Расширение

- Новая карточка каталога: id в structural массив + ключи в en/ru copy.
- Новый статический fallback в AI: принимать `locale` в builder вердикта.