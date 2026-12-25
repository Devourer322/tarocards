# Implementation Simulation

1. **DuckDNS не указывает на IP** → certbot fail, TLS нет → OAuth ломается. Mitigation: nslookup до certbot.
2. **Prisma на хосте снова зависнет** → `timeout 300` → Docker path → engines в `webapp/node_modules/.prisma`.
3. **Забыли OPENAI** → health ok, AI-эндпоинты 500 → добавить ключ и restart.
4. **NEXT_PUBLIC на HTTP, AUTH на HTTPS** → рассинхрон cookies → оба на https://arkanataro.duckdns.org.