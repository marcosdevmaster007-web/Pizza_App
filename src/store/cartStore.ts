import { create } from 'zustand';
import { CartItem, OrderData } from '@/data/menuData';

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  
  addItem: (item) => set((state) => ({
    items: [...state.items, { ...item, id: `${item.id}-${Date.now()}` }]
  })),
  
  removeItem: (id) => set((state) => ({
    items: state.items.filter((item) => item.id !== id)
  })),
  
  updateQuantity: (id, quantity) => set((state) => ({
    items: state.items.map((item) =>
      item.id === id ? { ...item, quantity, totalPrice: (item.totalPrice / item.quantity) * quantity } : item
    )
  })),
  
  clearCart: () => set({ items: [] }),
  
  getTotal: () => {
    const state = get();
    return state.items.reduce((total, item) => total + item.totalPrice, 0);
  },
  
  getItemCount: () => {
    const state = get();
    return state.items.reduce((count, item) => count + item.quantity, 0);
  }
}));

interface AdminStore {
  whatsappNumber: string;
  deliveryFee: number;
  isOpen: boolean;
  openingHours: string;
  setWhatsappNumber: (number: string) => void;
  setDeliveryFee: (fee: number) => void;
  setIsOpen: (open: boolean) => void;
  setOpeningHours: (hours: string) => void;
}

export const useAdminStore = create<AdminStore>((set) => ({
  whatsappNumber: '5511999999999',
  deliveryFee: 5.00,
  isOpen: true,
  openingHours: '18:00 - 23:00',
  setWhatsappNumber: (number) => set({ whatsappNumber: number }),
  setDeliveryFee: (fee) => set({ deliveryFee: fee }),
  setIsOpen: (open) => set({ isOpen: open }),
  setOpeningHours: (hours) => set({ openingHours: hours })
}));
