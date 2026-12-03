    import StatusBadge from './StatusBadge';
import { STATUS_LIST } from '../../constants/orderStatus';
import { rupiah } from '../../utils/format';

export default function OrderCard({ order, onChangeStatus }) {
    return (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
        <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-slate-400 font-mono">{order.id.slice(0, 8)}</span>
            <StatusBadge status={order.status} />
        </div>

        <h3 className="font-bold text-lg">{order.customerName}</h3>
        <ul className="text-sm text-slate-400 mt-1">
            {order.items.map((i) => (
            <li key={i.name}>{i.qty}× {i.name}</li>
            ))}
        </ul>
        <p className="mt-2 text-sm font-semibold">Total: {rupiah(order.total)}</p>

        <div className="mt-3 flex justify-end gap-2">
            {STATUS_LIST.map((s) => (
            <button
                key={s}
                disabled={order.status === s}
                onClick={() => onChangeStatus(order.id, s)}
                className="bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs px-3 py-1.5 rounded"
            >
                {s}
            </button>
            ))}
        </div>
        </div>
    );
}