# RISK_MITIGATION

**Phase:** RISK  
**Date:** 2026-12-21

---

| ID | Риск | Уровень | Митигация | Owner / когда |
|----|------|---------|-----------|----------------|
| R1 | API без Bearer блокирует mobile | 🔴 | Track B до полноценного C; health без auth в A | Перед C |
| R2 | Регрессия web session | 🔴 | Тесты cookie path + smoke web | Track B merge |
| R3 | OAuth misconfiguration Android | 🟡 | Документ SHA-1 + client id; checklist в `mobile/README` | Track C |
| R4 | Дрейф списка практик | 🟡 | Импорт ID из единого TS или codegen из `implemented-readings.ts` | W2 |
| R5 | iOS не собирается на Windows | 🟡 | Явно в README; CI macOS позже | До App Store |
| R6 | Раздувание репо бинарниками | 🟡 | `.gitignore` review | Track A |
| R7 | Версии RN несовместимы с модулями | 🟡 | Context7 + pin versions в `mobile/package.json` | Track A |
| R8 | AI costs / rate limits | 🟢 | Те же server limits что web | Наблюдение |
| R9 | ChromaDB M7 offline | 🟢 | Документация в `docs/tasks/` | — |

---

## Критические риски — статус до реализации

| ID | Статус |
|----|--------|
| R1 | План принят, код не написан |
| R2 | План тестов зафиксирован |

---

**Status:** RISK MITIGATION DOCUMENTED