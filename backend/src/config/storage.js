import path from 'node:path';
import { mkdirSync } from 'node:fs';

// Lokasi penyimpanan file (di Docker: volume assetdata)
export const ASSET_DIR = path.resolve(process.env.ASSET_DIR || 'uploads');
// Awalan URL publik yang dikembalikan ke klien
export const CDN_PUBLIC_PATH = (process.env.CDN_PUBLIC_PATH || '/cdn').replace(/\/$/, '');
export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

// Ekstensi ditentukan dari tipe yang diizinkan, bukan dari nama file pengguna
export const ALLOWED_TYPES = {
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp',
    'application/pdf': '.pdf',
};

mkdirSync(ASSET_DIR, { recursive: true });