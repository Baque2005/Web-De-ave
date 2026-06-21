import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Product } from './products';
import { fetchProductById } from './products';

export type CartItem = Product & { qty: number };

type CartContextValue = {
  cart: CartItem[];
  totalItems: number;
  totalPrice: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (product: Product, qty?: number) => void;
  updateQty: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      if (typeof window === 'undefined') return [];
      const raw = localStorage.getItem('cart');
      if (!raw) return [];
      const parsed = JSON.parse(raw) as { id: string; qty: number }[];
      // initialize with minimal shape; detailed data will be refreshed when opening
      return parsed.map(
        (p) =>
          ({
            id: p.id,
            name: '',
            species: '',
            price: 0,
            image: '',
            description: '',
            qty: p.qty,
          }) as CartItem
      );
    } catch (e) {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = useCallback((product: Product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      const max = typeof product.quantity === 'number' ? product.quantity : Infinity;
      if (existing) {
        const newQty = Math.min(existing.qty + qty, max);
        return prev.map((i) => (i.id === product.id ? { ...i, qty: newQty } : i));
      }
      const initialQty = Math.min(qty, max);
      return [...prev, { ...(product as Product), qty: initialQty }];
    });
    setCartOpen(true);
  }, []);

  const updateQty = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev.flatMap((i) => {
        if (i.id !== id) return [i];
        const max = typeof i.quantity === 'number' ? i.quantity : Infinity;
        const desired = i.qty + delta;
        const newQty = Math.min(Math.max(1, desired), max);
        return newQty <= 0 ? [] : [{ ...i, qty: newQty }];
      })
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const totalItems = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);
  const totalPrice = useMemo(() => cart.reduce((s, i) => s + i.qty * i.price, 0), [cart]);

  const value: CartContextValue = {
    cart,
    totalItems,
    totalPrice,
    cartOpen,
    setCartOpen,
    addToCart,
    updateQty,
    removeItem,
  };

  // persist minimal cart (id + qty) to localStorage
  useEffect(() => {
    try {
      const minimal = cart.map((i) => ({ id: i.id, qty: i.qty }));
      localStorage.setItem('cart', JSON.stringify(minimal));
    } catch (e) {
      // ignore
    }
  }, [cart]);

  // when opening cart, refresh product data from backend to ensure latest prices/fields
  useEffect(() => {
    if (!cartOpen || cart.length === 0) return;
    let cancelled = false;
    (async () => {
      const refreshed = await Promise.all(
        cart.map(async (item) => {
          try {
            const p = await fetchProductById(item.id);
            if (!p) return item;
            return { ...p, qty: item.qty } as CartItem;
          } catch (e) {
            return item;
          }
        })
      );
      if (!cancelled) setCart(refreshed);
    })();
    return () => {
      cancelled = true;
    };
  }, [cartOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
