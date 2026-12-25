# Architecture

```
Пользователь
    │ HTTPS
    v
arkanataro.duckdns.org ──A──> 185.77.136.89
    │
    v
nginx :443/:80
    │ proxy
    v
arcana-web (systemd) → next start @ 127.0.0.1:3000
    │
    ├── PostgreSQL 16 @ 127.0.0.1:5432
    └── OpenAI (server-side only, OPENAI_API_KEY)
```

Сборка: хост Node 22 + **Docker** только для `prisma generate` (Linux engines).