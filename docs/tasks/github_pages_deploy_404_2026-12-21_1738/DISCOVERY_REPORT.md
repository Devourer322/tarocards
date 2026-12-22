# DISCOVERY_REPORT

## Запрос

После перевода репозитория в **Public** деплой GitHub Pages по-прежнему падает.

## Фрагмент лога

```
Fetching artifact metadata for "github-pages" ...
Found 1 artifact(s)
Creating Pages deployment with payload: { "artifact_id": ..., "pages_build_version": "871495af...", ... }
Error: Creating Pages deployment failed
Error: HttpError: Not Found
Error: Failed to create deployment (status: 404)
Ensure GitHub Pages has been enabled: https://github.com/Devourer322/tarocards/settings/pages
```

## Интерпретация

| Наблюдение | Вывод |
|------------|--------|
| Артефакт `github-pages` существует | Job `build` и `upload-pages-artifact@v3` отработали |
| Падение на `createPagesDeployment` с **404** | GitHub API **не находит** настроенный сайт Pages для публикации через **Actions** |
| Предупреждение `punycode` | Шум Node.js, к exit code не относится |
| Время deploy ~7 с | Сборка не в логе ошибки — узкое место именно **настройка Pages на GitHub** |

## Корневая причина (наиболее вероятная)

**Pages не опубликован с источником «GitHub Actions».**

Типичные состояния репозитория при этом симптоме:

1. Pages **никогда не включали** (раздел Settings → Pages без активного источника).
2. Источник **«Deploy from a branch»** (main/docs/root) — workflow `deploy-pages` при таком источнике получает **404**, потому что API ожидает режим **GitHub Actions**.
3. Репозиторий сделали Public, но **не** сменили Source на GitHub Actions (публичность ≠ включение Pages).

## Что исключено по коду в `arcana`

- Workflow [`.github/workflows/deploy-github-pages.yml`](../../../.github/workflows/deploy-github-pages.yml) соответствует официальной схеме: `permissions` (`pages: write`, `id-token: write`), artifact `webapp/out`, job `deploy` с `environment: github-pages`.
- Ошибка **не** в `next build` / `build:pages` (иначе не было бы артефакта).

## Вторичные причины (если после шага «GitHub Actions» 404 остаётся)

- Org policy: Pages отключены администратором организации.
- Нет прав **admin** на репозиторий (нужно изменить Settings → Pages).
- Деплой идёт не из того репозитория (fork без Pages на upstream — редко при owner `Devourer322/tarocards`).

## Критерий успеха

В **Actions** job `Deploy to GitHub Pages` зелёный; в **Settings → Pages** указан последний deployment и URL вида `https://devourer322.github.io/tarocards/`.