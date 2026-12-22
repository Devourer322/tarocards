# Бренд: новый логотип, favicon, иконки mobile

## Артефакты
| Файл | Назначение |
|------|------------|
| `webapp/public/assets/brand/icon-source.jpg` | Исходник знака (генерация + правки) |
| `webapp/public/assets/brand/logo.png` | Шапка/футер (`ASSETS.brand.logo`) |
| `webapp/src/app/icon.png` | Favicon Next.js (32) |
| `webapp/src/app/apple-icon.png` | iOS web bookmark (180) |
| `webapp/src/app/favicon.ico` | Классический favicon (16+32) |
| `mobile/android/app/src/main/res/mipmap-*/ic_launcher*.png` | Иконка Android |
| `mobile/ios/.../AppIcon.appiconset/Icon-*.png` | Иконка iOS |
| `docs/tasks/new_style/current/assets/brand/logo.png` | Эталон new_style |

## Повторная сборка
```bash
npm run brand:sync-icons
```
После смены `icon-source.jpg`.

## Визуал
Золотой полумесяц и звезда в тонком круге, фон лаунчера `#0a0118`. На иконках mobile и в `logo.png` — подпись **«АРКАНА»** (золотой градиент, SVG в `composeBrandTile`). Favicon 16/32 — только знак (без текста).

Подпись под иконкой на Android/iOS: `app_name` / `CFBundleDisplayName` = **Аркана**.

## Mobile
Иконка лаунчера обновится после переустановки debug/release APK; Metro Reload не меняет `ic_launcher`.