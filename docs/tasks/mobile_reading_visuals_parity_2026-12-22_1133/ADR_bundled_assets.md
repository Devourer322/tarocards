# ADR: растровые визуалы mobile — копия из web, не HTTP с API

**Date:** 2026-12-22  
**Task:** `mobile_reading_visuals_parity_2026-12-22_1133`

## Контекст

Первый черновик SOLUTION предлагал грузить `/tarot/*.jpg` с origin webapp через `API_BASE_URL`. Это лишняя зависимость от сети, cleartext в dev и путаница «данные для картинок с API».

## Решение

Копировать статику из `webapp/public/` в `mobile/assets/`, резолвить `cardId` → `require()` локально. API только отдаёт id выпавших карт (уже так в `resultExtras`).

## Последствия

- Увеличение размера APK/IPA (колода JPG).
- После смены колоды на web — запуск `mobile:sync-assets`.
- Единый источник истины по **именам файлов** — по-прежнему `webapp/src/lib/tarot/cards.ts`; drift ловится code review + sync script.

## Альтернатива (отклонена)

CDN/API origin для каждого показа карты — только для remote-only ассетов (не наш случай для core колоды).