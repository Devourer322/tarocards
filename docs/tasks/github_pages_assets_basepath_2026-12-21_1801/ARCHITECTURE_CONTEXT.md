# ARCHITECTURE_CONTEXT

## Деплой

```mermaid
flowchart LR
  CI[deploy-github-pages.yml] --> Build[build:pages + GITHUB_PAGES]
  Build --> Out[webapp/out]
  Out --> GH[GitHub Pages CDN]
  User[Браузер] --> GH
```

- Workflow: `.github/workflows/deploy-github-pages.yml`
- Env: `GITHUB_PAGES=true`, `NEXT_PUBLIC_BASE_PATH=/tarocards`, `NEXT_PUBLIC_SITE_URL=https://devourer322.github.io/tarocards`
- Конфиг: `webapp/next.config.ts` → `output: "export"`, `basePath`, `assetPrefix`, `trailingSlash: true`

## Поток URL

| Тип | Локально | На Pages |
|-----|----------|----------|
| Маршрут `/` | `http://localhost:3000/` | `…/tarocards/` |
| `_next/static` | с basePath при export | `…/tarocards/_next/…` |
| `public/assets/x` | `/assets/x` | должен быть `…/tarocards/assets/x` |
| Текущий код `ASSETS.*` | ок на localhost | **битый** — `/assets/x` на корне `github.io` |

## Потребители `ASSETS`

`SiteHeader`, `SiteFooter`, `HeroTarotFan`, `CosmicBackdrop`, `PricingSection`, `landing-data`, `build-reading-categories`, каталоги numerology/astrology/chinese zodiac.

Дополнительно без basePath: Open Graph в `webapp/src/app/layout.tsx` (`/assets/brand/preview.png`).