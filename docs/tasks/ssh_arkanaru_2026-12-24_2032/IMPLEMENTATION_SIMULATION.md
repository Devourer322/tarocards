# Implementation Simulation

1. `ssh -i id_ed25519 root@IP` → OK после добавления ключа.
2. `ssh arkanaru` → резолв через config → тот же ключ → OK.
3. Отказ: истёкший пароль без PTY → auth fail до смены.