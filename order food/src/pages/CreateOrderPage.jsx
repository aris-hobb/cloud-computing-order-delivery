import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import orderService from '../services/orderService';
import useCart from '../hooks/useCart';
import OrderForm from '../components/orders/OrderForm';
import Alert from '../components/common/Alert';

export default function CreateOrderPage() {
    const navigate = useNavigate();
    const { cart, items, setQty, reset } = useCart();
    const [customerName, setCustomerName] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!customerName.trim() || items.length === 0) {
            setError('Isi nama pelanggan dan pilih minimal 1 menu.');
            return;
        }

        setSubmitting(true);
        try {
            await orderService.create({ customerName: customerName.trim(), items });
            reset();
            navigate('/');
        } catch (err) {
            console.error(err);
            setError('Gagal membuat pesanan!');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section>
        <h2 className="text-lg font-bold mb-3">Buat Pesanan Baru</h2>
        <Alert message={error} />
        <OrderForm
            customerName={customerName}
            onNameChange={setCustomerName}
            cart={cart}
            onQtyChange={setQty}
            onSubmit={handleSubmit}
            submitting={submitting}
        />
        </section>
    );
}