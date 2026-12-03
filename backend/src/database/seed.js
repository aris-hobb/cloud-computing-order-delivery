import { randomUUID } from 'node:crypto';
import 'dotenv/config';
import pool from '../config/db.js';
import initDatabase from './init.js';
import Order from '../models/Order.js';
import orderRepository from '../repositories/orderRepository.js';
import { ORDER_STATUS } from '../constants/orderStatus.js';

await initDatabase();

const samples = [
    ['Budi', [{ name: 'Nasi Goreng', price: 20000, qty: 2 }, { name: 'Es Teh', price: 5000, qty: 2 }], ORDER_STATUS.PREPARING],
    ['Siti', [{ name: 'Ayam Geprek', price: 18000, qty: 1 }], ORDER_STATUS.PREPARING],
    ['Andi', [{ name: 'Mie Ayam', price: 15000, qty: 3 }], ORDER_STATUS.DELIVERING],
    ['Rina', [{ name: 'Soto Ayam', price: 17000, qty: 1 }, { name: 'Es Teh', price: 5000, qty: 1 }], ORDER_STATUS.DONE],
];

for (const [name, items, status] of samples) {
    await orderRepository.create(new Order(randomUUID(), name, items, status));
}

console.log(`[SEED] ${samples.length} pesanan dummy ditambahkan.`);
await pool.end();