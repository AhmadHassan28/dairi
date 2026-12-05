import type { CartItem } from "../types/cart";
import type { FulfillmentZone } from "../types/product";

export const LAHORE_CITY = "Lahore";

export function canShipToCity(item: Pick<CartItem, "fulfillmentZone">, city: string): boolean {
  return item.fulfillmentZone === "nationwide" || city.trim().toLowerCase() === LAHORE_CITY.toLowerCase();
}

export function getBlockedItems(cart: CartItem[], city: string): CartItem[] {
  return cart.filter((item) => !canShipToCity(item, city));
}

export function isColdChainZone(zone: FulfillmentZone): boolean {
  return zone === "lahore_cold_chain";
}
