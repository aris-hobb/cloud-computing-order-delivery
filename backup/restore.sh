#!/bin/sh
export PGPASSWORD="$POSTGRES_PASSWORD"

if [ -z "$RESTORE_FILE" ]; then
    echo "[RESTORE] RESTORE_FILE wajib diisi. File yang tersedia:"
    ls -l /backups/food_delivery_*.dump
    exit 1
fi

FILE="/backups/$RESTORE_FILE"
[ -f "$FILE" ] || { echo "[RESTORE] file tidak ditemukan: $FILE"; exit 1; }
pg_restore --list "$FILE" > /dev/null || { echo "[RESTORE] dump tidak valid"; exit 1; }

echo "[RESTORE] memakai $FILE ($(wc -c < "$FILE") bytes)"
pg_restore -h db -U "$POSTGRES_USER" -d "$POSTGRES_DB" --clean --if-exists --no-owner "$FILE" || exit 1

echo "[RESTORE] selesai, status pesanan sekarang:"
psql -h db -U "$POSTGRES_USER" -d "$POSTGRES_DB" -c "SELECT status, COUNT(*) FROM orders GROUP BY status ORDER BY status;"