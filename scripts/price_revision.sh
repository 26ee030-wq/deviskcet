#!/bin/bash
# EX9 - Price revision batch job (run by cron).
# Reads data/price_revision.csv (item_id,new_price) and updates data/menu.json.
# A timestamped backup of menu.json is taken first.

BASE="$(cd "$(dirname "$0")/.." && pwd)"
MENU="$BASE/data/menu.json"
CSV="$BASE/data/price_revision.csv"
LOG="$BASE/logs/price_revision.log"

mkdir -p "$BASE/logs" "$BASE/data/backups"

if [ ! -f "$CSV" ]; then
    echo "$(date '+%F %T') ERROR: $CSV not found" >> "$LOG"
    exit 1
fi

cp "$MENU" "$BASE/data/backups/menu-$(date +%Y%m%d-%H%M%S).json"

COUNT=0
while IFS=, read -r id price; do
    # skip comments and blank lines
    case "$id" in \#*|"") continue ;; esac
    if [[ "$id" =~ ^[0-9]+$ && "$price" =~ ^[0-9]+(\.[0-9]+)?$ ]]; then
        sed -i -E "/\"id\": *$id,/ s/\"price\": *[0-9.]+/\"price\": $price/" "$MENU"
        echo "$(date '+%F %T') item $id -> Rs.$price" >> "$LOG"
        COUNT=$((COUNT + 1))
    else
        echo "$(date '+%F %T') SKIPPED invalid line: $id,$price" >> "$LOG"
    fi
done < "$CSV"

echo "$(date '+%F %T') Price revision done ($COUNT items)" >> "$LOG"
echo "Price revision done ($COUNT items)."
