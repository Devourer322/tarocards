#!/usr/bin/env bash
# Бесплатный Let's Encrypt + бесплатный DuckDNS (DNS-01, без HTTP с VPS).
# Токен: duckdns.org → subdomain arkanataro → скопировать token (не пароль, бесплатно).
set -euo pipefail

DOMAIN=arkanataro.duckdns.org
DUCKDOMAIN=arkanataro
EMAIL="${ACME_EMAIL:-admin@arkanataro.duckdns.org}"
TOKEN_FILE="${DUCKDNS_TOKEN_FILE:-/root/.duckdns-token}"

if [[ -z "${DUCKDNS_TOKEN:-}" ]]; then
  if [[ -f "$TOKEN_FILE" ]]; then
    DUCKDNS_TOKEN="$(tr -d '\r\n' < "$TOKEN_FILE")"
  else
    echo "Нужен DUCKDNS_TOKEN или файл $TOKEN_FILE" >&2
    exit 1
  fi
fi

export DuckDNS_Token="$DUCKDNS_TOKEN"

ACME_SH="/root/.acme.sh/acme.sh"
if [[ ! -x "$ACME_SH" ]]; then
  ACME_SH="/opt/acme.sh/acme.sh"
fi
if [[ ! -x "$ACME_SH" ]]; then
  echo "Нет acme.sh: положите распакованный репозиторий в /opt/acme.sh" >&2
  exit 1
fi

"$ACME_SH" --set-default-ca --server letsencrypt
"$ACME_SH" --issue --dns dns_duckdns -d "$DOMAIN" --keylength ec-384

CERT_DIR="/root/.acme.sh/${DOMAIN}_ecc"
mkdir -p /etc/nginx/ssl
install -m 600 "$CERT_DIR/${DOMAIN}.key" /etc/nginx/ssl/privkey.pem
install -m 644 "$CERT_DIR/fullchain.cer" /etc/nginx/ssl/fullchain.pem

cat > /etc/nginx/sites-available/arcana <<'NGINX'
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    server_name arkanataro.duckdns.org 185.77.136.89;
    location ^~ /.well-known/acme-challenge/ {
        root /var/www/certbot;
        default_type "text/plain";
    }
    location / {
        return 301 https://$host$request_uri;
    }
}
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name arkanataro.duckdns.org;
    ssl_certificate /etc/nginx/ssl/fullchain.pem;
    ssl_certificate_key /etc/nginx/ssl/privkey.pem;
    client_max_body_size 20M;
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 120s;
    }
}
NGINX

ln -sf /etc/nginx/sites-available/arcana /etc/nginx/sites-enabled/arcana
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx
echo "OK: https://$DOMAIN/"