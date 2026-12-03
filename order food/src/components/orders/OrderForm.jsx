import { MENU } from '../../constants/menu';
import { rupiah } from '../../utils/format';

export default function OrderForm({ customerName, onNameChange, cart, onQtyChange, onSubmit, submitting }) {
    return (
        <form onSubmit={onSubmit} className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
        <input
            value={customerName}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="Nama pelanggan"
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {MENU.map((m) => (
            <label key={m.name} className="flex items-center justify-between bg-slate-800 rounded-lg px-3 py-2 text-sm">
                <span>{m.name} <span className="text-slate-400">({rupiah(m.price)})</span></span>
                <input
                type="number"
                min="0"
                value={cart[m.name] || 0}
                onChange={(e) => onQtyChange(m.name, e.target.value)}
                className="w-16 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-right"
                />
            </label>
            ))}
        </div>

        <button
            type="submit"
            disabled={submitting}
            className="bg-orange-500 hover:bg-orange-400 disabled:opacity-50 text-slate-950 font-bold text-sm px-4 py-2 rounded-lg"
        >
            {submitting ? 'Mengirim...' : 'Kirim Pesanan'}
        </button>
        </form>
    );
}