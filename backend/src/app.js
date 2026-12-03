import express from 'express';
import pool from './config/db.js';
import orderRoutes from './routes/orderRoutes.js';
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
app.use(notFound);
app.use(errorHandler);

export default app;