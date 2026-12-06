import express from 'express';
import pool from './config/db.js';
import orderRoutes from './routes/orderRoutes.js';
import assetRoutes from './routes/assetRoutes.js';
import { ASSET_DIR } from './config/storage.js';
import { notFound, errorHandler } from './middlewares/errorHandler.js';

const app = express();

app.use(express.json());

// Health check (berguna untuk Docker healthcheck & monitoring)
app.get('/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');
        res.json({ status: 'ok', database: 'connected' });
    } catch {
        res.status(503).json({ status: 'error', database: 'disconnected' });
    }
});

// Prefix "/api" dihapus oleh proxy (Vite/nginx), jadi di sini cukup "/orders"
app.use('/orders', orderRoutes);
app.use('/uploads', assetRoutes);

// HANYA untuk baseline stress test "sebelum CDN". Pada kondisi normal NONAKTIF,
// sehingga API tidak melayani file statis.
if (process.env.SERVE_STATIC === 'true') {
    app.use('/files', express.static(ASSET_DIR));
}

app.use(notFound);
app.use(errorHandler);

export default app;