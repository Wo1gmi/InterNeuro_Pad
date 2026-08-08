#!/usr/bin/env bash
# Локальный сервер для сайта — без сторонних расширений Chrome.
# Запуск:  ./serve.sh [порт]
set -euo pipefail
cd "$(dirname "$0")"
PORT="${1:-8000}"
echo "Сайт доступен на http://localhost:${PORT}"
python3 -m http.server "$PORT"
