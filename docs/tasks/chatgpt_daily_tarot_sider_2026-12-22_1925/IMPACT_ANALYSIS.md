# IMPACT_ANALYSIS

## Если arcana копирует функции Daily Tarot

| Изменение | Затронутые области | Риск |
|-----------|-------------------|------|
| Поле «вопрос» в `tarot-three` | UI overlay, `build-reading-context`, промпты OpenAI, mobile parity | Средний: i18n, лимиты токенов |
| Динамические позиции (3 шаблона) | i18n readings, results schema, history replay | Средний: обратная совместимость history |
| Reversed cards | `lib/tarot/*`, все tarot UI, AI prompts, визуал flip | Высокий: объём контента |
| User-driven draw (клик по колоде ×3) | Состояние ceremony, отличие от auto `drawThreeCards()` | Низкий–средний: UX тесты |
| Follow-up chat | Новый API/thread model, billing | Высокий: уже отмечено в competitor research |

## Если ничего не делать

- Пользователи, уже в ChatGPT, могут выбрать **бесплатный** интерактивный таро с memory вместо перехода на arcana для **узкого** сценария «3 карты + вопрос».
- Пользователи arcana по-прежнему получают **портал**, **mobile**, **кельтский крест**, **руны/астро** — сегменты вне ChatGPT app.

## Регрессии

В этой задаче код не менялся — регрессий нет.