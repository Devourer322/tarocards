# RISK_MITIGATION

| Риск | Уровень | Митигация |
|------|---------|-----------|
| Расхождение логики basePath с `next.config.ts` | 🟡 | Один источник env `NEXT_PUBLIC_BASE_PATH`; при рефакторе — вынести `normalizeBasePath` в общий модуль |
| User site (`username.github.io` без repo) | 🟢 | `NEXT_PUBLIC_BASE_PATH` пустой — helper no-op |
| Консольные AuthError на Pages | 🟢 | Документировано; опциональный флаг static preview |
| Тесты smoke | 🟢 | Прогнать `test:smoke` локально после правок |