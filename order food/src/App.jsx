import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import OrderListPage from './pages/OrderListPage';
import CreateOrderPage from './pages/CreateOrderPage';
import MediaPage from './pages/MediaPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<OrderListPage />} />
                <Route path="/orders/new" element={<CreateOrderPage />} />
                <Route path="/media" element={<MediaPage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
}

export default App;