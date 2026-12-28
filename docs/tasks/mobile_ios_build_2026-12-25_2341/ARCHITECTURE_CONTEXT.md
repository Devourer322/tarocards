# ARCHITECTURE: iOS-сборка mobile/

**Task ID:** `cycle_-react-native-mobile_872366`  
**Phase:** ARCHITECTURE

## Overview

- **Клиент:** `mobile/` → RN 0.89, New Architecture, Hermes.
- **Сборка iOS:** CocoaPods (`ArcanaMobile.xcworkspace`), bundle id **`com.arkana.app`** (target Xcode `ArcanaMobile` — имя из шаблона RN).
- **Конфиг API:** `mobile/.env` → Babel `inline-dotenv` → `src/config/env.ts`.
- **Бэкенд:** HTTPS Route Handlers на `https://arkanataro.duckdns.org` (без локального webapp).

## Integration points

| Слой | Точка |
|------|--------|
| JS bundle (debug) | Metro :8081 на Mac, устройство по Wi‑Fi |
| REST | `API_BASE_URL` + `/api/mobile/auth/*`, `/api/readings/*` |
| Native | Google Sign-In, Keychain, IAP — через autolinking + Podfile |

## Constraints

- ATS: только HTTPS к проду; local networking для dev HTTP.
- Podfile: `modular_headers` для GoogleUtilities / RecaptchaInterop (static RN).
- Пересборка после смены `.env`.

**Status:** ARCHITECTURE COMPLETE