# IMPLEMENTATION_SIMULATION

## Сценарий гостя

1. Boot → guest JWT → `MainTabs` / **Главная**.
2. Видит hero как на web, веер карт, «Choose your reading».
3. Справа **Войти** → `ProfileScreen` (Google / guest explain).
4. Tap «Get Free Reading» → `Practice` `tarot-three`.
5. Tab **Практики** → chip **Руны** → `rune-daily`.

## Сценарий 3 vs 4 tabs

- При **3 tabs** сегмент переключается без смены bottom selection — меньше когнитивной нагрузки.
- При **4 tabs** переключение домена = смена tab — быстрее для power users, хуже для «одной главной».

## Метрики успеха

- Визуальное сходство с web mobile (hero + readings) по чеклисту дизайна.
- До любой из 19 практик ≤ 3 тапа с главной.