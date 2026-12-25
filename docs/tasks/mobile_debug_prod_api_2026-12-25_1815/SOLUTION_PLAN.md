# Solution Plan

1. `mobile/.env`: `API_BASE_URL=https://arkanataro.duckdns.org` (без trailing slash).
2. Пересобрать и поставить debug: `npm run mobile:android` (корень репо) или `mobile:apk` + `mobile:install-debug`.
3. Проверка на устройстве: экран загрузки / hint в навигаторе показывает prod URL; health → «ok».
4. Откат: вернуть `API_BASE_URL` на локальный и пересобрать.