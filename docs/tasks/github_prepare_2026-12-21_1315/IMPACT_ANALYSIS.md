# IMPACT_ANALYSIS

## Затронутые области

| Область | Риск | Комментарий |
|---------|------|-------------|
| Обычный `npm run build` | Низкий | Без `GITHUB_PAGES` конфиг прежний |
| `history/[id]` на Node prod | Низкий | `generateStaticParams` пустой — на SSR/Node id по-прежнему открывается клиентом |
| SEO metadata | Средний на Pages | Нужен `NEXT_PUBLIC_SITE_URL` в CI (задан в workflow) |
| Разработчики | Низкий | `docs/debug/` в gitignore — только локальные M7 debug-папки |

## Не затронуто

- Prisma, Docker, smoke/visual тесты (как были, требуют Node-сервера).