# Solution Plan

1. Первый вход root с паролем (PTY) → смена истёкшего пароля.
2. Установка `authorized_keys` для `id_ed25519.pub`.
3. Убедиться, что `ssh` active.
4. Локальный `Host arkanaru` по аналогии с `claimy`.
5. Smoke: `ssh arkanaru hostname`.