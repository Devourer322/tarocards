# ARCHITECTURE_CONTEXT

## Цепочка CI → Pages

```mermaid
sequenceDiagram
  participant WF as deploy-github-pages.yml
  participant Build as job build
  participant Art as upload-pages-artifact
  participant Dep as deploy-pages@v4
  participant API as GitHub Pages API

  WF->>Build: npm run build:pages → webapp/out
  Build->>Art: artifact name github-pages
  WF->>Dep: needs build, env github-pages
  Dep->>API: POST createPagesDeployment (OIDC)
  API-->>Dep: 404 если Pages source ≠ GitHub Actions
  API-->>Dep: 200 + page_url при успехе
```

## Конфигурация в репозитории

- Сборка: `GITHUB_PAGES=true`, `NEXT_PUBLIC_BASE_PATH=/<repo>`, `NEXT_PUBLIC_SITE_URL=https://<owner>.github.io/<repo>`.
- OIDC: `permissions.id-token: write` + `pages: write` для токена деплоя.

## Разделение ответственности

| Слой | Где живёт |
|------|-----------|
| Статика | `webapp/out` (CI) |
| Публикация | Только после включения **Pages + GitHub Actions** в настройках GitHub |
| SSR/API/DB | Не на Pages; см. `webapp/README.md` |