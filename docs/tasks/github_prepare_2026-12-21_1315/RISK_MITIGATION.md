# RISK_MITIGATION

| Риск | Уровень | Митигация |
|------|---------|-----------|
| Утечка секретов в git | 🔴 | `.env*` в gitignore; шаблон только `docs/env.local.template` |
| Ожидание «всё работает на Pages» | 🟡 | Явный раздел «что не работает» в `docs/github-pages.md` |
| Прерванный `build:pages` оставляет api переименованным | 🟢 | `finally` restore; путь в gitignore |
| Неверный basePath (битые ассеты) | 🟡 | CI задаёт `NEXT_PUBLIC_BASE_PATH=/${{ repo }}` |
| Дубли `build` в корневом package.json | 🟡 | Переименованы legacy-скрипты |