# Git pull при локальных изменениях (2026-12-28)

## Симптом

```text
git pull
error: Your local changes to the following files would be overwritten by merge:
  INDEX.md, docs/env.local.template, mobile/.env.example, mobile/README.md,
  mobile/android/app/build.gradle, mobile/ios/.../project.pbxproj,
  mobile/package-lock.json, package.json
```

## Состояние на момент анализа

| Параметр | Значение |
|----------|----------|
| Ветка | `master` |
| Отставание от `origin/master` | **2 коммита** (`266a09f`, `0f8569c`) |
| Локальный HEAD | `bb9e555` |
| Изменено (tracked) | 18 файлов (+ docs/tasks SOLUTION_PLAN и т.д.) |
| Неотслеживаемое | `docs/tasks/mobile_ios_build_2026-12-25_2341/`, `mobile/ios/ArcanaMobile.xcworkspace/`, `com/arkana/`, auth helpers, Podfile.lock |

Удалёнка тянет **~120 файлов**: Android release (keystore scripts, AAB/APK), legal-страницы webapp, IAP/reading UI, backdrop tarot, много `docs/tasks/`.

## Пересечение с локальной работой

Оба изменяли одни и те же пути, в т.ч. mobile Android/iOS и корневые `package.json`.

**Важно — applicationId Android:**

| Источник | `namespace` / `applicationId` |
|----------|-------------------------------|
| `origin/master` | `com.arkana` |
| Локально (незакоммичено) | `com.arkana.app` |

После pull потребуется **осознанно выбрать** один идентификатор (см. INDEX.md: канон `com.arkana.app` для бренда Arkana).

## Рекомендуемая последовательность (без потери работы)

### Вариант A — WIP-коммит на отдельной ветке (предпочтительно)

```bash
cd /Users/dev/arkana/tarocards
git checkout -b wip/mobile-ios-sync-20261228
git add -A
git commit -m "WIP: локальная mobile iOS/Android и auth до sync с origin"
git checkout master
git pull origin master
git merge wip/mobile-ios-sync-20261228
# разрешить конфликты, затем тесты mobile
```

### Вариант B — stash с untracked

```bash
cd /Users/dev/arkana/tarocards
git stash push -u -m "pre-pull mobile ios 2026-12-28"
git pull origin master
git stash pop
```

Без флага `-u` неотслеживаемые файлы (`xcworkspace`, `com/arkana/`, task folder) **не попадут в stash** и могут мешать checkout/merge.

## Ожидаемые конфликты при merge/stash pop

- `mobile/android/app/build.gradle` — id пакета + release signing с remote
- `mobile/ios/.../project.pbxproj` — локальные правки signing/Pods vs remote
- `mobile/package-lock.json`, `package.json` — скрипты и зависимости
- `INDEX.md`, `mobile/README.md`, `mobile/.env.example` — документация и env

## После успешного pull

1. Сверить `applicationId` / bundle id с политикой релиза (Play / App Store).
2. `npm install` в корне и `npm --prefix mobile install`.
3. `cd mobile/ios && pod install` (если Podfile изменился на remote).
4. Прогнать сценарий из `docs/tasks/mobile_ios_build_2026-12-25_2341/INSTALL_LOG.md`.

## Запрет git

Не делать `git reset --hard` и не отбрасывать stash, пока WIP не закоммичен или не скопирован в отдельную ветку.

## Выполнено (вариант A)

1. Ветка `wip/mobile-ios-sync-20261228` — WIP-коммит `0cb9898`
2. `master` fast-forward до `0f8569c`
3. Merge WIP → master; конфликты разрешены в пользу **`com.arkana`** (Play / [`mobile_bundle_id_com_arkana_2026-12-27_2045`](../mobile_bundle_id_com_arkana_2026-12-27_2045/README.md)), сохранены iOS Podfile, workspace, auth (`configureGoogleSignIn.ts`), docs `mobile_ios_build_*`