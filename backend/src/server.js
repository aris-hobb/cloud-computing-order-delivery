import 'dotenv/config';
import app from './app.js';
import pool from './config/db.js';
import initDatabase from './database/init.js';

const PORT = process.env.PORT || 3000;
await initDatabase();
const server = app.listen(PORT, () => {
    console.log(`[API] Berjalan di port ${PORT}`);
});

// Graceful shutdown: penting saat container di-stop/restart
const shutdown = () => {
    console.log('[API] Shutting down...');
    server.close(async () => {
        await pool.end();
        process.exit(0);
    });
};

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);