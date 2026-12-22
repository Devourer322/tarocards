# IMPLEMENTATION_REPORT — исправление «плашка / ошибка доступа»

## Симптом
Пользователь сообщил «ошибка» при работающих `GET /api/readings/access 200` в логах webapp.

## Анализ логов
- Критических 5xx по readings/access нет.
- Есть `POST /api/practices 403` — лимит сохранения практик у гостя (ожидаемо до подписки), не падение API.
- Повторяющиеся `GET /api/readings/access` — обновление при каждом фокусе вкладки каталога.
- `[auth] AUTH_GOOGLE_ID` — предупреждение о неверном Google Client ID в `.env`; на гостевой OAuth не влияет.

## Корневая причина UX (mobile)
1. `isPracticePremiumLocked` при `user === null` возвращал `false` → премиум-практики показывали `›`, переход на экран практики и красный текст `needSubscription` вместо модалки.
2. На `PracticeScreen` блокировка премиума шла только через `!gate.canStart` без единого `isPracticePremiumLocked` и без `PremiumUpsellModal`.

## Изменения
- `mobile/src/lib/reading/isPremiumLocked.ts` — скрывать плашки только при подтверждённом PLUS/PRO, для гостя/загрузки опираться на каталог `PREMIUM_ONLY_READING_IDS` и поля API.
- `PracticeCategoryScreen` — не считать строку «заблокированной» пока `authLoading`.
- `PracticeScreen` — модалка подписки при входе на премиум-практику и при «Сделать расклад»; возврат назад после закрытия.

## Доп. фикс (premiumBadgeShort)
В `PracticeAccessBadge` проп назывался `ui` и затенял импорт `ui` из `strings.ts` → в `trailing` обращение к `ui.premiumBadgeShort` читало поле API, Red Screen. Проп переименован в `accessUi`.

## Проверка
- Профиль → «План: FREE» — плашки на 12 premium-only практиках.
- «План: PLUS/PRO» — плашки скрыты (продуктовое правило).
- После правок: Metro Reload или пересборка APK.