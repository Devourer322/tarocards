# Google Play: подписки (in-app / «внутриигровые» покупки)

**Создано:** 2026-12-27 20:35  
**Приложение:** `com.arkana` · каталог в коде: `webapp/src/lib/billing/mobile-store-catalog.ts`

В консоли Google это не отдельный тип «внутриигровая покупка» для подписок — нужен раздел **Subscriptions** (автопродление). Разовые покупки — **In-app products**; у Арканы сейчас только подписки **Plus**.

---

## 0. Предусловия

| Шаг | Где |
|-----|-----|
| Аккаунт разработчика Play Console | [play.google.com/console](https://play.google.com/console) |
| **Монетизация** — merchant profile (платёжный профиль) заполнен | Play Console → **Monetize with Play** → настройка продавца |
| Приложение создано с package name **`com.arkana`** | тот же, что в `mobile/android/app/build.gradle` |
| Загружен **AAB** (Play не принимает APK в «App bundles») | `npm run mobile:aab:release` → `mobile/dist/arcana-mobile-release.aab` → **Release** → Testing |

Без merchant profile подписки не активируются. Без загруженного билда тест покупок на устройстве часто недоступен.

---

## 1. Включить монетизацию для приложения

1. Play Console → выберите **Аркана** (`com.arkana`).
2. **Monetize** → **Products** → **Subscriptions** (или **In-app products** — для подписок используйте именно **Subscriptions**).
3. Если просят — примите соглашения по платным приложениям / налогам.

---

## 2. Создать subscription group (группу подписок)

1. **Subscriptions** → **Create subscription group** (одна группа на Plus).
2. Имя группы, например: `arcana_plus`.

В одной группе пользователь может иметь только одну активную подписку Plus; периоды 1/3/6/12 — разные base plans одного продукта или отдельные product id (у нас — **отдельные Product ID**, проще с текущим кодом).

---

## 3. Четыре подписки — Product ID как в коде

Для **каждого** ID создайте подписку: **Create subscription**

| Product ID (обязательно точь-в-точь) | Период для пользователя | Название (пример RU) |
|--------------------------------------|-------------------------|----------------------|
| `arcana_plus_1m` | 1 месяц | Plus · 1 месяц |
| `arcana_plus_3m` | 3 месяца | Plus · 3 месяца |
| `arcana_plus_6m` | 6 месяцев | Plus · 6 месяцев |
| `arcana_plus_12m` | 12 месяцев | Plus · 12 месяцев |

### В карточке каждой подписки

1. **Product ID** — скопируйте из таблицы (изменить после создания нельзя).
2. **Name** / **Benefits** — кратко: безлимитные AI-расклады, история, премиум-практики (см. `subtitleRu` в каталоге).
3. **Base plan**:
   - Billing period: **1 month** / **3 months** / **6 months** / **12 months** (под ID).
   - **Auto-renewing**.
4. **Price** — задайте для нужных стран (Россия и др.).
5. Статус base plan: **Active** (после активации и цен).

Старые ID (`arcana_plus_monthly`, `arcana_pro_yearly`, …) создавать **не нужно**, если не поддерживаете старых покупателей в Play; в коде они только для verify legacy.

---

## 4. Тестирование без реальных денег

**Settings** → **License testing** (или **Monetize** → **License testing**):

- Добавьте Gmail тестовых аккаунтов.
- На устройстве войдите в Play Store **этим** аккаунтом.
- Установите сборку из **Internal testing** (или signed release с тем же `applicationId`).

Карта для license testers не списывает деньги (тестовые покупки).

**Order management**: отмена тестовых подписок — Play Console → **Order management**.

---

## 5. Связь с приложением и сервером

### Приложение (уже в репо)

- `react-native-iap` запрашивает SKU из `mobile/src/lib/billing/product-ids.ts` (синхрон с каталогом).
- Экран **Подписка Plus** → `GET /api/mobile/billing/catalog` → покупка → `POST /api/mobile/billing/verify`.

Product ID в Play **должны совпадать** с каталогом, иначе цены «—» и кнопка неактивна.

### Сервер prod (`webapp/.env.local` на VPS)

Для **реальной** верификации Google (не `MOBILE_IAP_DEV_VERIFY=true`):

```env
GOOGLE_PLAY_PACKAGE_NAME=com.arkana
GOOGLE_PLAY_SERVICE_ACCOUNT_JSON={"type":"service_account",...}
```

**Service account:**

1. [Google Cloud Console](https://console.cloud.google.com/) — проект, привязанный к Play.
2. **IAM** → Service account → создать → ключ JSON.
3. Play Console → **Users and permissions** → пригласить email service account → роль **View financial data** + доступ к приложению (или **Admin** для малых команд).
4. Включить **Google Play Android Developer API** в Cloud.

Шаблон env: `docs/env.local.template`.

---

## 6. Чеклист перед продажей

- [ ] 4 подписки **Active**, цены заданы  
- [ ] Package `com.arkana` совпадает с APK/AAB  
- [ ] Internal testing: покупка → план **PLUS** в профиле приложения  
- [ ] Data safety / подписки: политика отмены — [`/refunds`](https://arkanataro.duckdns.org/refunds)  
- [ ] Деплой webapp с `GOOGLE_PLAY_*` на `arkanataro.duckdns.org`

---

## 7. Если в интерфейсе пишут «In-app products»

| Тип в Play | Для Арканы |
|------------|------------|
| **Subscriptions** | ✅ Plus 1/3/6/12 мес. |
| **In-app products** (one-time) | ❌ сейчас не используем |
| **In-game products** | термин для **игр**; для **App** → **Subscriptions** |

---

## Связанные задачи

- [mobile_plus_only_billing_2026-12-27_2015](../mobile_plus_only_billing_2026-12-27_2015/README.md)  
- [mobile_iap_premium_2026-12-23_1850](../mobile_iap_premium_2026-12-23_1850/README.md)  
- [google_play_sign_in_data_safety_2026-12-27_1705](../google_play_sign_in_data_safety_2026-12-27_1705/README.md)