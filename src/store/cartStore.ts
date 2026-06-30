import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem } from '../types/carrito.types';

interface CartStore {
  items: CartItem[];
  agregar: (item: Omit<CartItem, 'cantidad'>) => void;
  quitar: (presentacionId: string) => void;
  setCantidad: (presentacionId: string, cantidad: number) => void;
  vaciar: () => void;
  total: () => number;
  totalItems: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      agregar: (item) =>
        set((s) => {
          const existe = s.items.find((i) => i.presentacionId === item.presentacionId);
          if (existe) {
            return {
              items: s.items.map((i) =>
                i.presentacionId === item.presentacionId
                  ? { ...i, cantidad: Math.min(i.cantidad + 1, i.stockDisponible) }
                  : i,
              ),
            };
          }
          return { items: [...s.items, { ...item, cantidad: 1 }] };
        }),

      quitar: (id) =>
        set((s) => ({ items: s.items.filter((i) => i.presentacionId !== id) })),

      setCantidad: (id, cantidad) =>
        set((s) => ({
          items:
            cantidad < 1
              ? s.items.filter((i) => i.presentacionId !== id)
              : s.items.map((i) => (i.presentacionId === id ? { ...i, cantidad } : i)),
        })),

      vaciar: () => set({ items: [] }),

      total: () => get().items.reduce((s, i) => s + i.precio * i.cantidad, 0),

      totalItems: () => get().items.reduce((s, i) => s + i.cantidad, 0),
    }),
    { name: 'naturins-cart' },
  ),
);
