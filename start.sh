#!/bin/bash
# Start droid diagnostic terminal and open Chrome in kiosk mode

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

echo "Starting Droid Diagnostic Terminal..."
cd "$SCRIPT_DIR"
docker compose up --build -d

# Wait for nginx to be ready
echo "Waiting for server..."
until curl -s -o /dev/null http://localhost:8080; do
    sleep 0.5
done

echo "Launching browser..."
open -a "Google Chrome" --args \
    --kiosk \
    --no-default-browser-check \
    --disable-pinch \
    --overscroll-history-navigation=0 \
    "http://localhost:8080"
