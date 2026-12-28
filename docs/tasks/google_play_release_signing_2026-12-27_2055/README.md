# Google Play: release-подпись (upload keystore)

**2026-12-27 20:55**

Ошибка Play: *signed in debug mode* — в `build.gradle` release был привязан к `debug.keystore`. Исправлено: release только через **upload keystore**.

## Шаг 1 — создать keystore (один раз)

Из `mobile/android/app/` или через скрипт:

```bat
cd /d d:\arcana\mobile
scripts\create-android-upload-keystore.cmd
```

Интерактивный keytool часто застревает на `Is CN=... correct? [no]:` — нужно ввести **yes** целиком. Проще: скрипт с `-dname` (поля CN/O/L для Play не важны).

Пароль keystore: **не короче 6 символов**, повтор — тот же. На `Enter key password for <upload>` — **Enter** (тот же, что store).

Сохраните **store password** и **key password** — без них нельзя обновлять приложение в Play.

Файл: `mobile/android/app/upload-keystore.jks` (в git не попадает).

## Шаг 2 — keystore.properties

```bat
copy mobile\android\keystore.properties.example mobile\android\keystore.properties
```

Заполните реальные пароли. `storeFile=app/upload-keystore.jks` — путь от `mobile/android/`.

## Шаг 3 — SHA-1 в Google Cloud (OAuth)

```bat
keytool -list -v -alias upload -keystore mobile\android\app\upload-keystore.jks
```

Android OAuth client: package **`com.arkana`**, SHA-1 **release**.

## Шаг 4 — пересобрать AAB

```bat
cd /d d:\arcana
npm run mobile:aab:release
```

Загрузить: `mobile/dist/arcana-mobile-release.aab` (не старые APK/AAB с debug).

## Play App Signing

При первой загрузке Play предложит **Google Play App Signing** — обычно соглашаются; upload key остаётся у вас, Google хранит app signing key.

## Код

- `mobile/android/app/build.gradle` — `signingConfigs.release`
- Без `keystore.properties` `bundleRelease` / `assembleRelease` падают с понятной ошибкой