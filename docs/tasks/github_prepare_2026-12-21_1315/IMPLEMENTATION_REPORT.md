# IMPLEMENTATION_REPORT

## Сделано

- Корневой `.gitignore` — полный список для публикации.
- `webapp/package.json`: скрипт `build:pages`.
- `webapp/next.config.ts`: static export + basePath под Pages.
- `webapp/scripts/build-static-pages.mjs`.
- `history/[id]/page.tsx`: параметры для static export.
- `.github/workflows/deploy-github-pages.yml`.
- `docs/github-pages.md`, пакет документов M7 в этой папке.
- Корневой `package.json`: `build:pages`, исправлены дубли `build`/`start`.

## Не выполнялось в среде агента

- `git push`, создание репозитория на GitHub.
- Прогон `npm run build:pages` (нужно подтверждение команды у владельца репо).

## Рекомендуемая проверка

```cmd
cd /d d:\arcana\webapp
npm run build:pages
```

При успехе — push в `main` и включение Pages (GitHub Actions).