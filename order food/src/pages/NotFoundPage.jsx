import { Link } from 'react-router-dom';

export default function NotFoundPage() {
    return (
        <div className="text-center py-20">
        <h2 className="text-3xl font-bold text-orange-400">404</h2>
        <p className="text-slate-400 mt-2">Halaman tidak ditemukan.</p>
        <Link to="/" className="inline-block mt-4 text-sky-400 hover:underline">
            Kembali ke Daftar Pesanan
        </Link>
        </div>
    );
}