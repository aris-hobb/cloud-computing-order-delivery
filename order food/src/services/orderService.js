import axiosClient from '../api/axiosClient';

const orderService = {
    getAll: async () => (
        await axiosClient.get('/orders')
    ).data,
    create: async (payload) => (
        await axiosClient.post('/orders', payload)
    ).data,
    updateStatus: async (id, status) => (
        await axiosClient.patch(`/orders/${id}`, { status })
    ).data,
};

export default orderService;