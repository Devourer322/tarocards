# SOLUTION_PLAN

## Шаг 1 — Включить источник GitHub Actions (обязательно)

1. Войти под учёткой с правом **Admin** на [tarocards](https://github.com/Devourer322/tarocards).
2. **Settings** → **Pages**.
3. Блок **Build and deployment**:
   - **Source:** выбрать **GitHub Actions** (не branch).
4. Нажать **Save**, если интерфейс её показывает.

Ожидаемый UI: подсказка про использование workflow `deploy-github-pages.yml` / «GitHub Actions» как источник.

## Шаг 2 — Перезапустить pipeline

**Actions** → workflow **Deploy GitHub Pages** → последний run → **Re-run all jobs**.

Либо пустой commit в `master` / `main` (ветка из `on.push.branches` в workflow).

## Шаг 3 — Проверка

| Место | Что проверить |
|-------|----------------|
| Run summary | Job `deploy` → step `Deploy to GitHub Pages` без 404 |
| Settings → Pages | **Your site is live at** `https://devourer322.github.io/tarocards/` |
| Браузер | Открывается лендинг с учётом `basePath` `/tarocards` |

## Шаг 4 — Если 404 не исчез

1. **Settings → Pages** — скрин/текст: что выбрано в **Source** (для отладки).
2. **Settings → Actions → General** — Workflow permissions: **Read and write** (для старых org policy; обычно не требуется при `permissions` в yaml).
3. Если репозиторий в **организации** — у админа org: **Policies** → разрешён ли **GitHub Pages**.
4. Альтернатива превью без Pages: Vercel / Cloudflare Pages (полный Next с API — отдельный хостинг, см. `docs/github-pages.md`).

## Изменения кода

**Не требуются** при текущем логе (build OK, deploy 404 на API Pages).