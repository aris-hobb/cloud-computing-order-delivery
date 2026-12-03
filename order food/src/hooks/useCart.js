import { useState, useMemo } from 'react';
import { MENU } from '../constants/menu';

export default function useCart() {
    const [cart, setCart] = useState({});
    const setQty = (name, qty) => setCart(
        (prev) => (
            { ...prev, [name]: Math.max(0, Number(qty) || 0) }
        )
    );
    const items = useMemo(
        () => MENU.filter((m) => cart[m.name] > 0).map((m) => ({ ...m, qty: cart[m.name] })),
        [cart],
    );

    const reset = () => setCart({});

    return { cart, items, setQty, reset };
}