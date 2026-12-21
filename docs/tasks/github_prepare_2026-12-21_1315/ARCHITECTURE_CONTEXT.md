# ARCHITECTURE_CONTEXT

## Сборки

| Режим | Env | Артефакт | API |
|-------|-----|----------|-----|
| Dev/Prod Node | — | `.next/` | Да |
| GitHub Pages | `GITHUB_PAGES=true` | `webapp/out/` | Нет (каталог `api` убирается на время build) |

## basePath

Project Pages: `https://<owner>.github.io/<repo>/` требует `NEXT_PUBLIC_BASE_PATH=/<repo>` в CI ([`deploy-github-pages.yml`](../../../.github/workflows/deploy-github-pages.yml)).

## Динамические маршруты

`history/[id]` — для export добавлены `generateStaticParams(): []` и `dynamicParams = false` (на Pages детали истории по id не генерируются).

## Корневой `package.json`

Устранены дубли ключей `build`/`start`: канон — `webapp`; legacy — `build:legacy` / `start:legacy`.