# Architecture: SSH arkanaru

```
[Windows PC]
  ~/.ssh/config  Host arkanaru → 185.77.136.89:22, user root
  ~/.ssh/id_ed25519  (private)
        │
        │  SSH pubkey auth
        v
[Ubuntu 24.04 VPS 185.77.136.89]
  sshd :22
  /root/.ssh/authorized_keys
```

Конфиг только на машине пользователя; секреты не в репозитории `arcana`.