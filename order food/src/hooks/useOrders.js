import { useState, useEffect, useCallback } from 'react';
import orderService from '../services/orderService';

export default function useOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchOrders = useCallback(async () => {
        setLoading(true);
        try {
        setOrders(await orderService.getAll());
        setError('');
        } catch (err) {
        console.error('Gagal terhubung ke API:', err);
        setError('Tidak dapat terhubung ke API / database.');
        } finally {
        setLoading(false);
        }
    }, []);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchOrders();
    }, [fetchOrders]);

    const changeStatus = async (id, status) => {
        try {
        const updated = await orderService.updateStatus(id, status);
        setOrders((prev) => prev.map((o) => (o.id === id ? updated : o)));
        } catch (err) {
        console.error(err);
        setError('Gagal memperbarui status di database!');
        }
    };

    return { orders, loading, error, refetch: fetchOrders, changeStatus };
}