# IMPLEMENTATION_SIMULATION

## Сценарий A — новый гость

1. `loginAsGuest` → `onboardingCompletedAt: null`  
2. `RootNavigator` рендерит `OnboardingScreen`  
3. Ввод `1990-05-15` + «День» → PATCH birth  
4. Имя «Анна» → PATCH username  
5. Экран: Овен / огонь / число судьбы N  
6. Тап на среднюю карту → API → сохранение → `completeOnboarding`  
7. MainTabs, табы доступны, Profile показывает «Анна»

## Сценарий B — попытка пропуска

- Нет кнопки Skip  
- `ProfileHeaderButton` недоступен (не в Main)  
- `BackHandler` return true на онбординге  

## Сценарий C — невалидная дата

- Кнопка «Далее» disabled или ошибка под полем  
- PATCH не вызывается  

## Сценарий D — сбой сети на финале

- Ошибка на экране, `completeOnboarding` не выставлен → при следующем запуске снова онбординг (данные шагов 1–2 уже в БД — можно префилл из `user` при refresh)