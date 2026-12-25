# ARCHITECTURE_CONTEXT

## Daily Tarot (ChatGPT + MCP)

```mermaid
sequenceDiagram
  participant U as User
  participant C as ChatGPT
  participant M as Model
  participant T as tarot.toolpipe.ai MCP
  participant V as Interactive Tarot UI

  U->>C: Вопрос / @Tarot
  C->>M: Запрос с memory + thread
  M->>T: create_tarot_spread_v2(question, positions)
  T->>V: Render draw UI (3 slots)
  U->>V: Draw 3 cards
  V->>T: prepare_tarot_reading(cards)
  M->>T: show_tarot_reading(interpretation streaming)
  T->>V: Result page (upright/reversed, summary, guidance)
  U->>C: Follow-up question
  M->>T: New spread session
```

**Слои:**

1. **Host (OpenAI ChatGPT)** — подключение app, Interactive surface, опционально Memory.
2. **Orchestration (LLM)** — выбор классического 3-card spread, язык, краткий opening в чате.
3. **MCP server (Sider)** — идемпотентные `request_id` / `spread_id`, state machine чтения.
4. **Client widget** — draw + dedicated reading view.

## arcana (webapp + mobile)

```mermaid
flowchart TB
  subgraph client [Client]
    UI[Reading overlays / ceremony]
    H[useAiReadingText]
  end
  subgraph api [webapp API]
    CTX[POST /api/readings/context]
    GEN[POST /api/readings/generate]
    ACC[GET /api/readings/access]
  end
  subgraph data [Domain]
    DECK[lib/tarot/cards.ts - RWS images + meanings]
    RES[lib/practices/results/tarot.ts]
  end
  DB[(Prisma history)]

  UI --> CTX
  UI --> H --> GEN
  UI --> DECK
  H --> RES
  UI --> DB
```

**Отличия интеграции:**

| Аспект | Daily Tarot | arcana |
|--------|-------------|--------|
| Контекст вопроса | Thread + Memory ChatGPT | Явный context в API; профиль пользователя |
| Draw | Пользователь в widget | `tarot-three`: random при open; daily: ритуал 1 карты |
| Reversed | Да (в product copy + flow) | Нет в колоде/логике |
| Spread positions | Динамические 3 позиции | `tarot-three`: только P-P-F |
| Вывод | Dedicated page + tool streaming | Overlay + typewriter AI text |
| Монетизация | Бесплатно в ChatGPT (Ent.) | FREE/PLUS, premium spreads |

## Точки соприкосновения roadmap arcana

Уже отмечено в [competitor_research SOLUTION_PLAN](../competitor_research_2026-11-30_1540/SOLUTION_PLAN.md): **Combined Daily Briefing**, **Follow-up chat (limited)**, шаринг истории — это зоны, где ChatGPT Tarot пересекается с планом arcana, но не закрывает нишу «единый эзотерический портал».