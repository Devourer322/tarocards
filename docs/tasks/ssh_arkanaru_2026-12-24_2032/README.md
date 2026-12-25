# SSH: доступ `ssh arkanaru`

**Создано:** 2026-12-24  
**Сервер:** `185.77.136.89` (Ubuntu 24.04.5 LTS)

## Результат

| Элемент | Значение |
|---------|----------|
| Alias | `ssh arkanaru` |
| Локальный конфиг | `C:\Users\i6836\.ssh\config` → блок `Host arkanaru` |
| Ключ | `C:\Users\i6836\.ssh\id_ed25519` (`forgeyourself-vps`) |
| Сервис | `ssh` (active), порт 22 |
| На сервере | `/root/.ssh/authorized_keys` — публичный ключ добавлен |

## Проверка

```cmd
ssh arkanaru hostname
```

Ожидается: hostname VPS + пользователь `root`.

## Важно (безопасность)

- Пароль `root`, переданный в чате, **истёк**; при первом входе был принудительно сменён на новый (сообщён пользователю отдельно, **не хранить в репозитории**).
- После настройки вход по ключу работает без пароля.
- Рекомендуется: `PermitRootLogin prohibit-password` + отдельный sudo-пользователь — отдельная задача hardening.

## M7

| Фаза | Файл |
|------|------|
| Discovery | [DISCOVERY_REPORT.md](./DISCOVERY_REPORT.md) |
| Architecture | [ARCHITECTURE_CONTEXT.md](./ARCHITECTURE_CONTEXT.md) |
| Solution | [SOLUTION_PLAN.md](./SOLUTION_PLAN.md) |
| Impact | [IMPACT_ANALYSIS.md](./IMPACT_ANALYSIS.md) |
| Simulation | [IMPLEMENTATION_SIMULATION.md](./IMPLEMENTATION_SIMULATION.md) |
| Risk | [RISK_MITIGATION.md](./RISK_MITIGATION.md) |
| Report | [IMPLEMENTATION_REPORT.md](./IMPLEMENTATION_REPORT.md) |