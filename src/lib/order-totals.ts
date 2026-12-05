import { siteConfig } from "@/config/site";
import { mockProducts } from "@/data/mock";
import type { CartItem } from "@/types/cart";

export function getCatalogUnitPrice(item: Pick<CartItem, "variantId">): number | null {
  for (const product of mockProducts) {
    const variant = product.variants.find((candidate) => candidate.id === item.variantId);
    if (variant) return variant.priceRupees;
  }
  return null;
}

export function getCartSubtotal(items: CartItem[]): number {
  return items.reduce((subtotal, item) => subtotal + (getCatalogUnitPrice(item) ?? 0) * item.quantity, 0);
}

export function getOrderTotal(subtotalRupees: number): number {
  return subtotalRupees + siteConfig.deliveryFeeRupees;
}
