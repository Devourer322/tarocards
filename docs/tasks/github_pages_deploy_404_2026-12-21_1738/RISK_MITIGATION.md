# RISK_MITIGATION

| Риск | Уровень | Митигация |
|------|---------|-----------|
| Pages недоступен на плане/в org | 🟡 | Vercel preview; проверить org policies |
| Повторный 404 после включения Actions | 🟢 | Подождать 1–2 мин, re-run; проверить owner/repo в URL workflow |
| Ожидание работы API на Pages | 🟡 | Документировано в `docs/github-pages.md` |
| Зависимость от имени репо `tarocards` | 🟢 | `NEXT_PUBLIC_BASE_PATH` берётся из `github.event.repository.name` в CI |

## Rollback

Отключить workflow или сменить Source обратно в Settings → Pages; артефакты Actions можно удалить вручную.