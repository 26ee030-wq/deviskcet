#!/bin/bash
# EX8 - Update the daily menu (specials) file automatically.
# Copies data/daily/<day>.json -> data/specials.json and stamps today's date.

BASE="$(cd "$(dirname "$0")/.." && pwd)"
DAY="$(date +%a | tr 'A-Z' 'a-z')"          # mon, tue, wed ...
SRC="$BASE/data/daily/$DAY.json"
DEST="$BASE/data/specials.json"
LOG="$BASE/logs/update.log"

mkdir -p "$BASE/logs"

if [ ! -f "$SRC" ]; then
    echo "$(date '+%F %T') ERROR: $SRC not found" >> "$LOG"
    echo "No menu file for $DAY"
    exit 1
fi

cp "$SRC" "$DEST"
sed -i "s/\"date\": *\"TODAY\"/\"date\": \"$(date +%F)\"/" "$DEST"

echo "$(date '+%F %T') Updated specials from $DAY.json" >> "$LOG"
echo "Daily menu updated for $(date +%A)."
# Feature branch: menu update script enhancement