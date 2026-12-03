import pool from '../config/db.js';
import Order from '../models/Order.js';

const toOrder = (row) =>
    new Order(row.id, row.customer_name, row.items, row.status, row.created_at.toISOString());

const orderRepository = {
    async findAll() {
        const { rows } = await pool.query('SELECT * FROM orders ORDER BY created_at DESC');
        return rows.map(toOrder);
    },

    async findById(id) {
        const { rows } = await pool.query('SELECT * FROM orders WHERE id = $1', [id]);
        return rows[0] ? toOrder(rows[0]) : null;
    },

    async create(order) {
        const { rows } = await pool.query(
            `INSERT INTO orders (id, customer_name, items, total, status, created_at)
            VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
            [
                order.id,
                order.customerName,
                JSON.stringify(order.items),
                order.calculateTotal(),
                order.status,
                order.createdAt,
            ],
        );
        return toOrder(rows[0]);
    },

    async updateStatus(id, status) {
        const { rows } = await pool.query(
            'UPDATE orders SET status = $2, updated_at = NOW() WHERE id = $1 RETURNING *',
            [id, status],
        );
        return rows[0] ? toOrder(rows[0]) : null;
    },
};

export default orderRepository;