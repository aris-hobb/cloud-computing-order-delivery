export function notFound(req, res) {
    res.status(404).json({ message: 'Endpoint tidak ditemukan.' });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
    // Error dari multer (file terlalu besar, dsb.)
    if (err.name === 'MulterError') {
        const tooBig = err.code === 'LIMIT_FILE_SIZE';
        return res.status(tooBig ? 413 : 400).json({
            message: tooBig ? 'Ukuran file maksimal 5 MB.' : 'Upload tidak valid.',
        });
    }

    const status = err.statusCode || 500;
    if (status === 500) console.error(err);
    res.status(status).json({
        message: status === 500 ? 'Terjadi kesalahan pada server.' : err.message,
    });
}