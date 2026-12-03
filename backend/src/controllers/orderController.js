import orderService from '../services/orderService.js';

const orderController = {
    async index(req, res) {
        res.json(await orderService.getOrders());
    },

    async store(req, res) {
        const order = await orderService.createOrder(req.body);
        res.status(201).json(order);
    },

    async updateStatus(req, res) {
        const order = await orderService.updateStatus(req.params.id, req.body.status);
        res.json(order);
    },
};

export default orderController;