import { ORDER_STATUS } from '../constants/orderStatus.js';

export class Order {
    constructor(id, customerName, items, status = ORDER_STATUS.PREPARING, createdAt = new Date().toISOString()) {
        this.id = id;
        this.customerName = customerName;
        this.items = items;
        this.status = status;
        this.createdAt = createdAt;
    }

    calculateTotal() {
        return this.items.reduce((sum, item) => sum + item.price * item.qty, 0);
    }

    updateStatus(newStatus) {
        this.status = newStatus;
    }

    toJSON() {
        return {
        id: this.id,
        customerName: this.customerName,
        items: this.items,
        status: this.status,
        total: this.calculateTotal(),
        createdAt: this.createdAt,
        };
    }
}

export default Order;