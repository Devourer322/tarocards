# Risk Mitigation

| Риск | Уровень | Митигация |
|------|---------|-----------|
| Зависание Prisma | 🔴 | Docker generate; `--ignore-scripts`; один release |
| 1 GB RAM | 🟡 | swap 2G; `NODE_OPTIONS=--max-old-space-size=768` |
| Слабый пароль БД `arcana` | 🟡 | localhost-only; сменить POSTGRES password позже |
| DuckDNS + LE rate limits | 🟢 | один certbot run после проверки DNS |
| Секреты в чате/репо | 🔴 | только `scp` `.env.local`, не коммитить |