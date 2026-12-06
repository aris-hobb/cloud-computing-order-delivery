import AppError from '../utils/AppError.js';
import { CDN_PUBLIC_PATH } from '../config/storage.js';

const assetService = {
    registerUpload(file) {
        if (!file) throw new AppError('File wajib diunggah (field "file").', 400);
        return {
            filename: file.filename,
            size: file.size,
            url: `${CDN_PUBLIC_PATH}/${file.filename}`,
        };
    },
};

export default assetService;