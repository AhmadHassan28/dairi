export {};
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { mockProducts } from "@/data/mock";
import type { CartItem } from "@/types/cart";

interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (variantId: string) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  removePerishableItems: () => void;
  clear: () => void;
}

const legacyVariantIds: Record<string, string> = {
  "cream-rich-250": "cream-250",
  "cream-rich-500": "cream-500",
  "ghee-classic-500": "ghee-500",
  "ghee-classic-1kg": "ghee-1kg",
  "ghee-family-500": "ghee-500",
  "ghee-family-1kg": "ghee-1kg",
};

function migrateCart(persistedState: unknown): CartState {
  const savedItems = (persistedState as { items?: CartItem[] } | undefined)?.items ?? [];
  const migrated = new Map<string, CartItem>();
  for (const savedItem of savedItems) {
    const variantId = legacyVariantIds[savedItem.variantId] ?? savedItem.variantId;
    const product = mockProducts.find((candidate) => candidate.variants.some((variant) => variant.id === variantId));
    const variant = product?.variants.find((candidate) => candidate.id === variantId);
    if (!product || !variant) continue;
    const existing = migrated.get(variantId);
    migrated.set(variantId, {
      productId: product.id,
      variantId,
      productName: product.name,
      size: variant.size,
      optionValue: variant.optionValue,
      unitPriceRupees: variant.priceRupees,
      fulfillmentZone: product.fulfillmentZone,
      quantity: (existing?.quantity ?? 0) + Math.max(1, Math.floor(savedItem.quantity || 1)),
    });
  }
  return { items: [...migrated.values()] } as CartState;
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
}), {
  name: "dairi-cart",
  storage: createJSONStorage(() => localStorage),
  version: 2,
  migrate: (persistedState) => migrateCart(persistedState),
}));
