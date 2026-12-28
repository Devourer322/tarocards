# Implementation Report — upload keystore

**2026-12-27 21:18**

## Сделано

1. **`mobile/android/app/upload-keystore.jks`** — RSA 2048, alias `upload`, validity 10000 days.
2. **`mobile/android/keystore.properties`** — локально, в git не входит (пароль только на машине).
3. **`mobile/scripts/create-android-upload-keystore.cmd`** — восстановлен (интерактивный keytool + `-dname`).
4. **`mobile/scripts/_list-upload-sha1.cmd`** — выводит SHA-1, читая пароль из `keystore.properties`.

## SHA-1 (upload key, OAuth `com.arkana`)

```
51:DF:3E:09:A3:3D:7C:46:A2:6C:F6:E8:36:BA:0A:36:A1:54:48:EA
```

## Следующие шаги (вручную)

```bat
cd /d d:\arcana
npm run mobile:aab:release
```

Загрузить `mobile/dist/arcana-mobile-release.aab` в Play (не артефакты с debug-подписью).

## Безопасность

- Пароль передан в чате — хранить keystore и properties только локально/в менеджере секретов.
- Одноразовый скрипт с паролем удалён после генерации.