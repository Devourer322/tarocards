# Impact Analysis

| Зона | Изменение |
|------|-----------|
| VPS | systemd unit, nginx vhost, TLS, `.env.local` |
| Репо | `scripts/deploy/arkanaru/*`, docs task |
| Google OAuth | Новый redirect URI |
| Mobile `API_BASE_URL` | Позже → `https://arkanataro.duckdns.org` |
| БД | `db push` на prod (схема как в prisma/) |

Риск простоя: только во время `systemctl restart arcana-web`.