#!/usr/bin/env bash
set -euo pipefail
cd /opt/arcana
tar -xf /tmp/arcana-patch.tar
sed -i 's/\r$//' scripts/deploy/arkanaru/release.sh || true
export PUBLIC_ORIGIN="${PUBLIC_ORIGIN:-https://arkanataro.duckdns.org}"
bash scripts/deploy/arkanaru/release.sh