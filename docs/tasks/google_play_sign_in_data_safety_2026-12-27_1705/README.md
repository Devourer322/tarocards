# Google Play: Sign in details + Data safety (Arcana)

**Создано:** 2026-12-27 17:05  
**Пакет:** `com.arcana.app`

## Sign in details — ответ

**Is any part of your app restricted?** → **Yes**

Причины по факту продукта ([INDEX.md](../../../INDEX.md), mobile):

| Критерий Google | В Arcana |
|-----------------|----------|
| Sign-in (Google) | Опционально в **Профиле**; по умолчанию **гость** (`POST /api/mobile/auth/guest`) |
| Подписки / tiers | Plus/Pro через Play Billing; часть практик `premium_only` |
| Онбординг | Обязателен до основного UI (не отдельный логин, но «закрытая» часть до шагов) |
| OTP / biometric / QR | Нет |
| WebView | Нет |

**No** выбирать нельзя: есть **access tiers** и **subscriptions** (`reading-access-catalog.ts`).

### Что указать ревьюерам (Sign-in instructions, EN)

Google не создаёт аккаунты и **не покупает** подписки. Нужен доступ ко **всем** экранам, включая премиум.

**Рекомендуемая схема (до отправки на review):**

1. Создать **тестовый Google-аккаунт** только для review (не личный).
2. Один раз войти в приложении: Профиль → Google Sign-In → привязать аккаунт.
3. В БД prod выставить этому `User`: `subscription_plan = pro` (или `plus`), `onboarding_completed_at` заполнен.
4. В консоли Play в **App access** передать:
   - **Username:** email тестового Google-аккаунта  
   - **Password:** пароль  
   - **Instructions** (пример):

```
1. Install and open the app (release build uses https://arkanataro.duckdns.org).
2. Complete the mandatory onboarding: any display name, birth date, approximate time of day, then pick one of three daily cards.
3. Explore free practices (e.g. Tarot Three Cards, Yes/No).
4. For all premium practices and the Subscription screen logic: open Profile → Sign in with Google using the credentials above. This account already has an active Pro plan on our server (no purchase required for review).
5. Do not use Play purchase flow for review; premium is pre-enabled for this account only.
```

**Гость без Google:** ревьюер увидит free-tier и онбординг, но **не** весь каталог — этого недостаточно для политики «full access».

### License testers (отдельно)

Добавьте себя в **License testers** для проверки IAP; это **не заменяет** App access для контента с server-side `subscriptionPlan`.

---

## URL для Play Console

- **Delete account URL** и **Delete data URL:** `https://arkanataro.duckdns.org/account/delete` (только **https**, без trailing slash).
- Страница **SSR** (EN + RU в HTML), не client-only — иначе Play пишет «couldn't find the URL».
- Опционально: **Yes** на «delete data without account» + тот же URL (секция partial deletion в тексте).

## Data safety — шаг 2 «Data collection and security»

| Вопрос | Ответ | Обоснование |
|--------|--------|-------------|
| Collect or share required data types? | **Yes** | API, профиль, онбординг, история, IAP, OpenAI |
| Encrypted in transit? | **Yes** | Release mobile → `https://arkanataro.duckdns.org` (TLS) |
| Account creation methods | **OAuth** + **Other** | Гость при первом запуске (`createGuestUser`) + опционально **Google**; нет email/password |
| | *Не отмечать* | Username and password / Username, password, and other authentication |
| | *Не отмечать* | My app does not allow users to create an account (гость = учётная запись в БД) |
| Delete account URL | **`https://arkanataro.duckdns.org/account/delete`** | Страница в webapp; задайте `NEXT_PUBLIC_SUPPORT_EMAIL` в prod |
| Delete some data without deleting account? | **No** | Нет UI/API удаления отдельных записей истории (`GET` only на `/api/practices`) |
| Independent security review / UPI | Не применимо | — |

### Текст для «Other» (если консоль просит пояснение)

Automatic guest profile on first app launch (server-issued user ID and session). User sets a display name during mandatory onboarding. Optional linking to a Google account (OAuth).

### Delete account URL — что должно быть на странице (до подачи)

Пример URL: `https://arkanataro.duckdns.org/account/delete` (страницу нужно **создать**).

Минимум для Play:

1. Название приложения / разработчика как в листинге.
2. Шаги: написать на `support@…` с email Google-аккаунта **или** описать будущую кнопку в приложении.
3. Что удаляется: `User`, `Practice`, refresh tokens, записи IAP metadata на сервере; что может остаться: агрегаты без идентификаторов, данные у OpenAI по их политике.
4. Срок обработки запроса (например 30 дней).

До публикации страницы поле **Delete account URL** в консоли заполнить нельзя корректно.

---

## Data safety — шаг 3+ (типы данных)

Данные уходят с устройства на **ваш сервер** и частично к **третьим лицам**.

### Собирается (Collected), передаётся с устройства

| Тип (Play taxonomy) | Что в Arcana | Обязательность |
|---------------------|--------------|----------------|
| **Name** | `username` (онбординг), имя из Google profile | Да / при Google |
| **Email** | При Google Sign-In | Опционально |
| **User IDs** | `User.id`, `googleId`, JWT session | Да |
| **Personal info — Other** | Дата рождения, приблизительное время (`birth_date`, `birth_time_approx`) | Да (онбординг) |
| **App interactions / Other user-generated content** | Результаты раскладов, история (`Practice.result` JSON) | Да при использовании |
| **Purchase history** | Статус подписки, product id, transaction id (верификация IAP на сервере) | При покупке |

Обычно **не** собираете сами: точная геолокация, контакты, SMS, фото (кроме URL аватара Google).

### Передаётся третьим лицам (Shared)

| Получатель | Данные | Зачем |
|------------|--------|--------|
| **OpenAI** | Текст промптов/контекст расклада (может включать имя, дату рождения в астрологии/нумерологии) | AI-интерпретации (`generate-reading-text`) |
| **Google** | OAuth при входе; Play Billing при покупке | Аутентификация / оплата |

SDK: `@react-native-google-signin/google-signin`, `react-native-iap`, `react-native-keychain` (токены **локально**; на сервер — refresh по API).

### Типичные ответы на шагах 2–4

- **Шифрование:** данные в транзите — HTTPS.
- **Можно ли запросить удаление:** укажите как в политике конфиденциальности (на лендинге упоминается deletion — URL политики должен совпадать с Play).
- **Цели:** Functionality, Account management, Analytics — только если реально есть аналитика (в mobile deps отдельного Firebase Analytics нет — не отмечать без SDK).
- **Optional vs required:** email только при Google; онбординг обязателен для основного приложения.

### Ephemeral

OpenAI-запросы не «только в RAM на устройстве» — это **collected** и **shared** с OpenAI.

---

## Связанные файлы

- `webapp/src/lib/readings/reading-access-catalog.ts` — free vs premium
- `prisma/schema.prisma` — `User`, `Practice`, `MobileStorePurchase`
- [mobile_onboarding_2026-12-23_1407](../mobile_onboarding_2026-12-23_1407/README.md)
- [mobile_iap_premium_2026-12-23_1850](../mobile_iap_premium_2026-12-23_1850/README.md)