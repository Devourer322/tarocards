# Пакет ассетов для регенерации дизайна

Каноническое приложение: **`webapp/`** ([INDEX.md](../../../INDEX.md)).

## Содержимое папки

| Путь | Назначение |
|------|------------|
| [GENERATION_BRIEF.md](./GENERATION_BRIEF.md) | Что генерировать заново: форматы, размеры, имена, куда класть в `webapp/public` |
| [MANIFEST.md](./MANIFEST.md) | Полный список файлов: эталон в `current/` → URL в проде |
| [PROCEDURAL_ASSETS.md](./PROCEDURAL_ASSETS.md) | То, что **не** лежит в `public/` (руны SVG, созвездия) |
| `current/assets/` | Копия `webapp/public/assets/` на 2026-12-21 |
| `current/tarot-deck/` | Копия `webapp/public/tarot/` (колода для раскладов) |

Связанный чеклист UI: [full_ui_redesign_checklist_2026-12-21_1215](../full_ui_redesign_checklist_2026-12-21_1215/DISCOVERY_REPORT.md).

## Как пользоваться

1. Открыть эталоны в `current/` и описание в `GENERATION_BRIEF.md`.
2. Сгенерировать новый набор с **теми же именами файлов** (или обновить пути в коде — см. manifest).
3. Положить результат в `webapp/public/…` по колонке «Deploy path» в `MANIFEST.md`.
4. Прогнать `cd webapp && npm run test:visual` и smoke по 19 практикам.

## Итого файлов (растровые)

| Группа | Кол-во |
|--------|--------|
| Бренд | 3 |
| Таро UI (backdrop, hero, thumbs) | 18 |
| Колода таро (лица + рубашка) | 79 |
| Нумерология (каталог) | 12 |
| Астрология (каталог) | 12 |
| Китайский зодиак | 12 |
| **Всего** | **136** |

Руны: 24 карточки каталога + камень в раскладе — см. `PROCEDURAL_ASSETS.md` (опционально 24+ JPG).

*Снимок: 2026-12-21*