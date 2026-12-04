#!/bin/sh
# Backup berkala: dump -> verifikasi -> rotasi
BACKUP_DIR=/backups
INTERVAL=${BACKUP_INTERVAL_SECONDS:-900}
KEEP=${BACKUP_KEEP:-24}
mkdir -p "$BACKUP_DIR"
export PGPASSWORD="$POSTGRES_PASSWORD"

backup_once() {
    ts=$(date +%Y%m%d_%H%M%S)
    tmp="$BACKUP_DIR/.tmp_${ts}.dump"
    file="$BACKUP_DIR/food_delivery_${ts}.dump"

    if pg_dump -h db -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Fc -f "$tmp" \
        && [ -s "$tmp" ] && pg_restore --list "$tmp" > /dev/null; then
        mv "$tmp" "$file"
        echo "[BACKUP] OK $file ($(wc -c < "$file") bytes)"
        ls -1t "$BACKUP_DIR"/food_delivery_*.dump | tail -n +$((KEEP + 1)) | xargs -r rm -f
    else
        echo "[BACKUP] GAGAL $ts"
        rm -f "$tmp"
    fi
}

while true; do
    backup_once
    sleep "$INTERVAL"
done