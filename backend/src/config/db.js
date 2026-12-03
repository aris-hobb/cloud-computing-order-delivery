import pg from 'pg';
import 'dotenv/config';

const pool = new pg.Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    max: 20,                        // jumlah koneksi maksimum (penting untuk stress test)
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000,
});

export default pool;