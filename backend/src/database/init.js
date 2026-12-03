import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import pool from '../config/db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export default async function initDatabase(retries = 10, delayMs = 3000) {
    const schema = readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');

    for (let attempt = 1; attempt <= retries; attempt++) {
        try {
            await pool.query(schema);
            console.log('[DB] Terhubung & skema siap.');
            return;
        } catch (err) {
            console.log(`[DB] Belum siap (${attempt}/${retries}): ${err.message}`);
            if (attempt === retries) throw err;
            await sleep(delayMs);
        }
    }
}