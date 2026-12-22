# GitHub Pages: deploy 404 (Not Found)

**Создано:** 2026-12-21 17:38  
**Репозиторий:** [Devourer322/tarocards](https://github.com/Devourer322/tarocards)  
**Симптом:** job `deploy` падает на `actions/deploy-pages@v4` с `HttpError: Not Found` (HTTP 404).

## Статус

| Job   | Результат (по логам пользователя) |
|-------|-----------------------------------|
| build | OK (артефакт `github-pages` найден) |
| deploy | FAIL — `Creating Pages deployment failed` |

## Быстрое решение

1. [Settings → Pages](https://github.com/Devourer322/tarocards/settings/pages)
2. **Build and deployment → Source:** **GitHub Actions** (не «Deploy from a branch»).
3. Сохранить, если есть **Save**.
4. **Actions** → последний workflow → **Re-run all jobs**.

Публичный репозиторий **не** включает Pages и **не** переключает источник на Actions автоматически.

## Документы M7

| Файл | Содержание |
|------|------------|
| [DISCOVERY_REPORT.md](./DISCOVERY_REPORT.md) | Разбор логов и корневая причина |
| [ARCHITECTURE_CONTEXT.md](./ARCHITECTURE_CONTEXT.md) | CI → Pages API |
| [SOLUTION_PLAN.md](./SOLUTION_PLAN.md) | Шаги на GitHub |
| [IMPACT_ANALYSIS.md](./IMPACT_ANALYSIS.md) | Что не затронуто |
| [RISK_MITIGATION.md](./RISK_MITIGATION.md) | План B |
| [IMPLEMENTATION_REPORT.md](./IMPLEMENTATION_REPORT.md) | Итог |

См. также: [docs/github-pages.md](../../github-pages.md)