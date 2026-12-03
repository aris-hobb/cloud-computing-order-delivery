import useOrders from '../hooks/useOrders';
import OrderCard from '../components/orders/OrderCard';
import Alert from '../components/common/Alert';

export default function OrderListPage() {
    const { orders, loading, error, refetch, changeStatus } = useOrders();

    return (
        <section>
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold">Daftar Status Pesanan (DR Test Target)</h2>
            <button
            onClick={refetch}
            className="bg-slate-800 hover:bg-slate-700 text-xs px-4 py-2 rounded-lg border border-slate-700"
            >
            🔄 Refresh State DB
            </button>
        </div>

        <Alert message={error} />

        {loading ? (
            <p className="text-slate-400">Memuat data dari PostgreSQL...</p>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {orders.map((order) => (
                <OrderCard key={order.id} order={order} onChangeStatus={changeStatus} />
            ))}
            {orders.length === 0 && !error && <p className="text-slate-400">Belum ada pesanan.</p>}
            </div>
        )}
        </section>
    );
}