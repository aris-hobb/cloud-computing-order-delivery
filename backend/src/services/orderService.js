import { randomUUID } from 'node:crypto';
import Order from '../models/Order.js';
import orderRepository from '../repositories/orderRepository.js';
import AppError from '../utils/AppError.js';
import { MENU } from '../constants/menu.js';
import { STATUS_LIST } from '../constants/orderStatus.js';

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const orderService = {
    getOrders: () => orderRepository.findAll(),

    async createOrder({ customerName, items }) {
        if (typeof customerName !== 'string' || !customerName.trim()) {
            throw new AppError('Nama pelanggan wajib diisi.', 400);
        }
        if (!Array.isArray(items) || items.length === 0) {
            throw new AppError('Pesanan minimal berisi 1 menu.', 400);
        }

        // Harga selalu diambil dari server, bukan dari klien
        const validItems = items.map(({ name, qty }) => {
            const menu = MENU.find((m) => m.name === name);
            if (!menu) throw new AppError(`Menu "${name}" tidak tersedia.`, 400);
            if (!Number.isInteger(qty) || qty < 1) { throw new AppError(`Jumlah untuk "${name}" tidak valid.`, 400); }
            return { name: menu.name, price: menu.price, qty };
        });

        const order = new Order(randomUUID(), customerName.trim(), validItems);
        return orderRepository.create(order);
    },

    async updateStatus(id, status) {
        if (!UUID_REGEX.test(id)) throw new AppError('ID pesanan tidak valid.', 400);
        if (!STATUS_LIST.includes(status)) throw new AppError('Status tidak valid.', 400);

        const updated = await orderRepository.updateStatus(id, status);
        if (!updated) throw new AppError('Pesanan tidak ditemukan.', 404);
        return updated;
    },
};

export default orderService;