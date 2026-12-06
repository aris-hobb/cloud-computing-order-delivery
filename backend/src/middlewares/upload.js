import multer from 'multer';
import { randomUUID } from 'node:crypto';
import AppError from '../utils/AppError.js';
import { ASSET_DIR, ALLOWED_TYPES, MAX_UPLOAD_BYTES } from '../config/storage.js';

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, ASSET_DIR),
    filename: (req, file, cb) =>
        cb(null, `${Date.now()}-${randomUUID().slice(0, 8)}${ALLOWED_TYPES[file.mimetype]}`),
});

const fileFilter = (req, file, cb) =>
    ALLOWED_TYPES[file.mimetype]
        ? cb(null, true)
        : cb(new AppError('Tipe file tidak didukung (jpg, png, webp, pdf).', 400));

export default multer({
    storage,
    fileFilter,
    limits: { fileSize: MAX_UPLOAD_BYTES, files: 1 },
});