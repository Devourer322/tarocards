#!/usr/bin/env bash
# First-time VPS setup for Arcana webapp (Ubuntu 24.04).
set -euo pipefail

export DEBIAN_FRONTEND=noninteractive

if [[ "$(id -u)" -ne 0 ]]; then
  echo "Run as root" >&2
  exit 1
fi

# apt-get update на некоторых VPS зависает — при сбое ставьте пакеты вручную или через образ без daily apt
apt-get update -qq || apt-get update
apt-get install -y -qq curl ca-certificates gnupg nginx git rsync docker.io docker-compose-v2 postgresql postgresql-contrib

# Swap (1GB RAM — Next build needs headroom)
if ! swapon --show | grep -q /swapfile; then
  fallocate -l 2G /swapfile || dd if=/dev/zero of=/swapfile bs=1M count=2048
  chmod 600 /swapfile
  mkswap /swapfile
  swapon /swapfile
  grep -q '/swapfile' /etc/fstab || echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi

# Node.js 22 (Nodesource)
if ! command -v node >/dev/null 2>&1; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y -qq nodejs
fi

# Docker (Postgres)
if ! command -v docker >/dev/null 2>&1; then
  apt-get install -y -qq docker.io docker-compose-v2
  systemctl enable --now docker
fi

mkdir -p /opt/arcana
echo "Bootstrap OK: node $(node -v), npm $(npm -v), docker $(docker --version)"