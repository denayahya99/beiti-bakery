import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { FlavorId } from '@/data/products';

export interface CartAddon {
  id: string;
  nameAr: string;
  quantity: number;
  unitPrice: number;
}

export interface CartItem {
  id: string;
  productSlug: string;
  productNameAr: string;
  optionId: number;
  optionNameAr: string;
  quantity: number;
  unitPrice: number;
  imageUrl: string;
  notes?: string;
  flavors?: { piece: number; nameAr: string }[];
  addons?: CartAddon[];
  addonsTotal?: number;
  needsDelivery?: boolean;
  deliveryArea?: string;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'id'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getSubtotal: () => number;
  getItemTotal: (item: CartItem) => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const id = `${item.productSlug}-${item.optionId}-${Date.now()}`;
        set((state) => ({
          items: [...state.items, { ...item, id }],
        }));
      },
      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        })),
      updateQuantity: (id, quantity) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id ? { ...i, quantity: Math.max(1, quantity) } : i
          ),
        })),
      clearCart: () => set({ items: [] }),
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
      getItemTotal: (item) => {
        const addonsTotal = item.addonsTotal ?? 0;
        return (item.unitPrice + addonsTotal) * item.quantity;
      },
      getSubtotal: () => {
        return get().items.reduce(
          (total, item) => total + get().getItemTotal(item),
          0
        );
      },
    }),
    {
      name: 'beiti-bakery-cart',
    }
  )
);

export type { FlavorId };
