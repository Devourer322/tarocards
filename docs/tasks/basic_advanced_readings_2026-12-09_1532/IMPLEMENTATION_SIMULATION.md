# Implementation Simulation

**Сценарий A — гость, «Общий расклад»**  
`requestLandingReading("general")` → `tarot-three` → `evaluateReadingStart` basic allowed → overlay без модалки входа.

**Сценарий B — гость, blur «Их чувства»**  
Клик по карточке недоступен; кнопка «Смотреть тарифы» → `/#pricing`.

**Сценарий C — FREE, карта дня из picker**  
`tarot-daily` advanced → `subscriptionUpsellModalOpen`.

**Сценарий D — PLUS в БД**  
`hasPremiumSubscription` true → advanced виден без blur; POST practice без decrement.