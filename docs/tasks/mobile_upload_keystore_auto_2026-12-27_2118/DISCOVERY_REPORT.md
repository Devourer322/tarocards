# Discovery — upload keystore (auto)

**2026-12-27 21:18**

## Контекст

- Release-сборка Android требует `mobile/android/keystore.properties` и `app/upload-keystore.jks` (см. `google_play_release_signing_2026-12-27_2055`).
- Интерактивный `keytool` у пользователя застревал на `Is CN=... correct?`.
- `create-android-upload-keystore.cmd` в репозитории был пустым.

## Цель

Создать upload keystore с паролем, заданным владельцем; заполнить `keystore.properties`; не коммитить секреты.

## Факты

- `keystore.properties` и `*.keystore` в `mobile/.gitignore`; расширение `.jks` — проверить отдельно.
- Alias: `upload`, dname: `CN=Dev, OU=m7, O=m7, L=Bangkok, ST=Bangkok, C=TH`.
- Store/key password совпадают (удобно для Gradle).