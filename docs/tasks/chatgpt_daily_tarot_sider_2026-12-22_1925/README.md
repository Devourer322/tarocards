# ChatGPT Daily Tarot (Sider) — исследование возможностей

**Создано:** 2026-12-22 19:25  
**Тип:** исследование / конкурентный анализ (без кода)  
**M7:** полный цикл  
**Связь:** [competitor_research_2026-11-30_1540](../competitor_research_2026-11-30_1540/README.md)

## Цель

Зафиксировать, что умеет приложение **Daily Tarot** (разработчик **Sider**, v**2.0.4**) в экосистеме ChatGPT, и сопоставить с практиками таро в **arcana**.

## Артефакты M7

| # | Файл | Статус |
|---|------|--------|
| — | [INTAKE.md](./INTAKE.md) | ✅ |
| 1 | [DISCOVERY_REPORT.md](./DISCOVERY_REPORT.md) | ✅ |
| 2 | [ARCHITECTURE_CONTEXT.md](./ARCHITECTURE_CONTEXT.md) | ✅ |
| 3 | [SOLUTION_PLAN.md](./SOLUTION_PLAN.md) | ✅ |
| 4 | [IMPACT_ANALYSIS.md](./IMPACT_ANALYSIS.md) | ✅ |
| 5 | [IMPLEMENTATION_SIMULATION.md](./IMPLEMENTATION_SIMULATION.md) | ✅ |
| 6 | [RISK_MITIGATION.md](./RISK_MITIGATION.md) | ✅ |
| 7 | [IMPLEMENTATION_REPORT.md](./IMPLEMENTATION_REPORT.md) | ✅ |

## Краткий вывод

- В ChatGPT это **подключаемое Interactive-приложение** (не классический одноразовый plugin API 2023 года): отдельный UI-виджет + набор **MCP-инструментов** на `tarot.toolpipe.ai/mcp`.
- Сейчас ядро — **интерактивный расклад ровно из 3 карт** с **выбором типа расклада под вопрос**, **прямым/перевёрнутым** положением, **отдельной страницей результата** (карты + сводка + практические рефлексии) и **follow-up в том же чате**.
- **arcana** сильнее по ширине продукта (19 практик, история, mobile, тарифы), но у Sider сильнее **контекст ChatGPT (память/чат)** и **вариативность расклада под формулировку вопроса** в рамках 3 карт; у arcana **нет перевёрнутых карт** и фиксированные позиции для `tarot-three`.

## Источники (внешние)

- [ChatGPT — Daily Tarot](https://chatgpt.com/plugins/plugin_asdk_app_6943a2c078b0819188de39e4fe168d9b)
- [MCP App Store — Daily Tarot (полный список tools)](https://mcp-app-store.keenethics-labs.com/app/tarot)
- [AI Tarot / toolpipe.ai](https://toolpipe.ai/ai-tarot) (маркетинг и политика приватности Sider)