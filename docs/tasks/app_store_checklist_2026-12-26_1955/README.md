# App Store: что заполнить для Arcana Mobile

**Создано:** 2026-12-26 19:55  
**Контекст:** `INDEX.md` → Mobile; волна **W5** (Store listing, iOS CI) ещё не описана детально — см. [react_native_mobile_app_2026-12-21_1500](../react_native_mobile_app_2026-12-21_1500/SOLUTION_PLAN.md).

## Идентификаторы (фиксированы в репо)

| Поле | Значение |
|------|----------|
| Bundle ID | `com.arcana.app` |
| Прод API (mobile release) | `https://arkanataro.duckdns.org` |

## 1. Apple Developer Program

- Оплаченная учётка (организация или физлицо).
- Mac + Xcode — релизная iOS-сборка; на Windows только Android ([RISK_MITIGATION mobile](../react_native_mobile_app_2026-12-21_1500/RISK_MITIGATION.md)).

## 2. developer.apple.com (не Connect)

| Шаг | Действие |
|-----|----------|
| App ID | `com.arcana.app` — capability **Sign In with Apple** (обязательно: в приложении есть Google, Guideline 4.8) |
| Key | Sign In with Apple + скачать `.p8`, **Key ID** |
| Key (IAP) | App Store Connect API key для серверной верификации покупок — **Issuer ID**, **Key ID**, `.p8` |
| Services ID | Только если Apple на **webapp** (NextAuth): domain + `https://arkanataro.duckdns.org/api/auth/callback/apple` |

Детали: [mobile_auth_apple_google SOLUTION_PLAN](../mobile_auth_apple_google_2026-12-23_1705/SOLUTION_PLAN.md) § B.

**Код Apple Sign-In в репозитории пока нет** — до ревью в App Store с Google-входом нужна реализация из того же плана (§ B4).

## 3. App Store Connect — приложение

Создать app с Bundle ID `com.arcana.app`, загрузить билд (Archive → TestFlight → App Review).

### Листинг (метаданные W5 — заполняете вручную)

- **Название**, **подзаголовок**, **описание** (RU основная аудитория — `defaultLocale: ru` в webapp).
- **Ключевые слова**, **категория** (Lifestyle / Entertainment / Reference — выбор по позиционированию).
- **Скриншоты** по размерам Apple (iPhone 6.7", 6.5", при необходимости iPad).
- **Иконка** — синхронизация из `webapp/public/assets/brand/` через `npm run brand:sync-icons`.
- **URL поддержки** — рабочий контакт/страница.
- **URL политики конфиденциальности** — публичная страница (в задачах RU/OpenAI отмечена как открытый риск, отдельного готового URL в INDEX нет).
- **Возрастной рейтинг** — анкета (контент: духовность, AI-интерпретации, без реальной «медицины/ставок»).
- **App Privacy** — согласовать с `mobile/ios/.../PrivacyInfo.xcprivacy` и фактическим сбором (аккаунт, история раскладов, OAuth email).

## 4. Подписки (In-App Purchase)

В **одной subscription group** — **4 auto-renewable**:

| Product ID | План |
|------------|------|
| `arcana_plus_monthly` | PLUS |
| `arcana_plus_yearly` | PLUS |
| `arcana_pro_monthly` | PRO |
| `arcana_pro_yearly` | PRO |

Каталог в коде: `webapp/src/lib/billing/mobile-store-catalog.ts`.  
Цены, локализации названий и review screenshot подписок — в Connect.  
Подробности: [mobile_iap_premium](../mobile_iap_premium_2026-12-23_1850/README.md).

## 5. Сервер (webapp prod `.env.local`)

Для реальной верификации Store (не `MOBILE_IAP_DEV_VERIFY`):

```env
APPLE_BUNDLE_ID=com.arcana.app
APPLE_ISSUER_ID=
APPLE_KEY_ID=
APPLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----"
# APPLE_IAP_SANDBOX=true — sandbox покупки
```

Шаблон: `docs/env.local.template` § Mobile IAP.

После Apple auth (когда будет код):

```env
APPLE_TEAM_ID=
# AUTH_APPLE_* — если web NextAuth
```

## 6. Google на iOS (если оставляете кнопку Google)

В Google Cloud — **iOS OAuth client** с Bundle ID `com.arcana.app` ([SOLUTION_PLAN](../mobile_auth_apple_google_2026-12-23_1705/SOLUTION_PLAN.md) § A1).

## 7. Статус в проекте

| Блок | Статус |
|------|--------|
| IAP + verify API | ✅ в коде |
| 4 SKU в Connect | ⏳ вручную |
| Sign in with Apple | ❌ план, не код |
| Store listing W5 | ⏳ не задокументирован по полям |
| iOS CI / релизный билд | ⏳ W5 |

## Связанные документы

- [INDEX.md](../../../INDEX.md) — секция Mobile
- [mobile/README.md](../../../mobile/README.md)
- [mobile_auth_apple_google_2026-12-23_1705](../mobile_auth_apple_google_2026-12-23_1705/README.md)
- [mobile_iap_premium_2026-12-23_1850](../mobile_iap_premium_2026-12-23_1850/README.md)