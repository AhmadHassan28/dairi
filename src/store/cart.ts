export {};
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { CartItem } from "@/types/cart";

interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (variantId: string) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  removePerishableItems: () => void;
  clear: () => void;
}

export const useCartStore = create<CartState>()(persist((set) => ({
  items: [],
  addItem: (item, quantity = 1) => set((state) => {
    const existing = state.items.find((line) => line.variantId === item.variantId);
    return { items: existing ? state.items.map((line) => line.variantId === item.variantId ? { ...line, quantity: line.quantity + quantity } : line) : [...state.items, { ...item, quantity }] };
  }),
  removeItem: (variantId) => set((state) => ({ items: state.items.filter((item) => item.variantId !== variantId) })),
  updateQuantity: (variantId, quantity) => set((state) => ({ items: quantity < 1 ? state.items.filter((item) => item.variantId !== variantId) : state.items.map((item) => item.variantId === variantId ? { ...item, quantity: Math.floor(quantity) } : item) })),
  removePerishableItems: () => set((state) => ({ items: state.items.filter((item) => item.fulfillmentZone !== "lahore_cold_chain") })),
  clear: () => set({ items: [] }),
}), { name: "dairi-cart", storage: createJSONStorage(() => localStorage) }));
