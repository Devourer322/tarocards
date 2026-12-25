# HTTPS бесплатно: Let's Encrypt + DuckDNS

**Да, это полностью бесплатно.** Платить никому не нужно: DuckDNS домен бесплатный, Let's Encrypt сертификат бесплатный.

Проблема не в «платном SSL», а в способе проверки **HTTP-01**: серверы Let's Encrypt с вашего VPS **не забирают** файл challenge (хостинг/сеть), хотя сайт по HTTP с обычного интернета открывается.

## Решение: DNS-01 (тот же Let's Encrypt)

Let's Encrypt проверяет владение доменом через **TXT-запись в DNS**. Для DuckDNS это делается **токеном API** с сайта duckdns.org (это не оплата, а ключ для обновления DNS).

### 1. Взять token (бесплатно)

1. Войти на [https://www.duckdns.org/](https://www.duckdns.org/)
2. Поддомен **arkanataro**
3. Скопировать **token** со страницы (длинная hex-строка)

### 2. acme.sh на VPS (если с сервера не качается GitHub)

С dev-ПК:

```cmd
curl -fsSL -o %TEMP%\acme.sh-master.tar.gz https://github.com/acmesh-official/acme.sh/archive/refs/heads/master.tar.gz
scp %TEMP%\acme.sh-master.tar.gz arkanaru:/tmp/
ssh arkanaru "tar -xzf /tmp/acme.sh-master.tar.gz -C /opt && mv /opt/acme.sh-master /opt/acme.sh"
```

### 3. Token и выпуск (без коммита token в git)

```bash
echo 'ВАШ_TOKEN' > /root/.duckdns-token
chmod 600 /root/.duckdns-token
bash /tmp/issue-https-dns-duckdns.sh
```

Или одной переменной: `DUCKDNS_TOKEN=... bash issue-https-dns-duckdns.sh`

### 3. Проверка

```bash
curl -fsS https://arkanataro.duckdns.org/api/health
```

Продление: `acme.sh` ставит cron при установке.

## Почему certbot --nginx не сработал

| Причина | Что видим |
|---------|-----------|
| HTTP-01 с VPS | LE: `Error getting validation data` |
| API LE | Периодические таймауты исходящего HTTPS |
| Rate limit | После серии неудач — пауза ~1 ч на HTTP-01 |

DNS-01 эти проверки **не использует**.