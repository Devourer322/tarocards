# Implementation Report: SSH arkanaru

## Выполнено

1. Смена истёкшего пароля root через SSH PTY (однократно).
2. Добавлен публичный ключ в `/root/.ssh/authorized_keys`, права `700`/`600`.
3. Проверен `systemctl is-active ssh` → `active`.
4. В `C:\Users\i6836\.ssh\config` добавлен блок `Host arkanaru`.
5. Проверка: `ssh arkanaru hostname` → `15870`.

## Не в scope

- Hardening `sshd_config`, отключение пароля для root, firewall, отдельный пользователь.
- Деплой arcana/webapp на сервер.

## Урок

На свежих VPS с принудительной сменой пароля автоматизация через `paramiko.exec_command` не работает — нужен shell/PTY до смены пароля.