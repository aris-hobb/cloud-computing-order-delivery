import { NavLink, Outlet } from 'react-router-dom';

const linkClass = ({ isActive }) =>
    `text-sm px-4 py-2 rounded-lg border ${
        isActive
            ? 'bg-orange-500 text-slate-950 border-orange-500 font-bold'
            : 'bg-slate-800 hover:bg-slate-700 border-slate-700'
    }`;

export default function MainLayout() {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 p-8">
            <header className="max-w-6xl mx-auto flex justify-between items-center pb-6 border-b border-slate-800">
                <div>
                    <h1 className="text-2xl font-bold text-orange-400">Food Delivery System (Kelompok 5)</h1>
                    <p className="text-slate-400 text-sm">PostgreSQL + Docker Resiliency & DR Testing</p>
                </div>
                <nav className="flex gap-2">
                    <NavLink to="/" end className={linkClass}>Daftar Pesanan</NavLink>
                    <NavLink to="/orders/new" className={linkClass}>Buat Pesanan</NavLink>
                    <NavLink to="/media" className={linkClass}>Media (CDN)</NavLink>
                </nav>
            </header>

            <main className="max-w-6xl mx-auto mt-6">
                <Outlet />
            </main>
        </div>
    );
}