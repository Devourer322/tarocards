# Discovery: SSH arkanaru

## Цель

Подключение к VPS `185.77.136.89` по алиасу `ssh arkanaru` (ключ, без пароля при каждом входе).

## Локальное окружение

- Windows OpenSSH 9.5, конфиг: `%USERPROFILE%\.ssh\config`
- Существующий ключ: `id_ed25519` (комментарий `forgeyourself-vps`)
- Образец alias: `Host claimy` в том же конфиге

## Сервер (факт)

- Ubuntu 24.04.5 LTS, hostname `15870`
- SSH на порту 22, сервис `ssh` active
- Пароль root **истёк** — без интерактивной смены `exec_command` недоступен (требуется PTY)

## Пробелы в репозитории

В `arcana` нет записей про IP `185.77.136.89` до этой задачи.