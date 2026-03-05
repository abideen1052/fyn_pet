import { create } from 'zustand';
import { CartItem, Pet } from '../types';

type CartStore = {
  items: CartItem[];
  addToCart: (pet: Pet) => void;
  removeFromCart: (id: string) => void;
  getTotal: () => number;
};

const useCartStore = create<CartStore>((set, get) => ({
  items: [],

  addToCart: (pet: Pet) => {
    const existing = get().items.find(item => item.id === pet.id);
    if (existing) {
      set({
        items: get().items.map(item =>
          item.id === pet.id ? { ...item, quantity: item.quantity + 1 } : item,
        ),
      });
    } else {
      set({ items: [...get().items, { ...pet, quantity: 1 }] });
    }
  },

  removeFromCart: (id: string) => {
    set({ items: get().items.filter(item => item.id !== id) });
  },

  getTotal: () => {
    return get().items.reduce(
      (sum, item) => sum + parseFloat(item.price) * item.quantity,
      0,
    );
  },
}));

export default useCartStore;
