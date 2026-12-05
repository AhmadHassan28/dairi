import type { CartItem } from "../types/cart";
import type { FulfillmentZone } from "../types/product";
import { supportedCities, type SupportedCity } from "@/config/cities";

export const LAHORE_CITY = "Lahore";

export function normalizeSupportedCity(city: string): SupportedCity | null {
  const normalized = city.trim().toLocaleLowerCase("en");
  return supportedCities.find((supportedCity) => supportedCity.toLocaleLowerCase("en") === normalized) ?? null;
}

export function canShipToCity(item: Pick<CartItem, "fulfillmentZone">, city: string): boolean {
  const supportedCity = normalizeSupportedCity(city);
  if (!supportedCity) return false;
  return item.fulfillmentZone === "nationwide" || supportedCity === LAHORE_CITY;
}

export function getBlockedItems(cart: CartItem[], city: string): CartItem[] {
  return cart.filter((item) => !canShipToCity(item, city));
}

export function isColdChainZone(zone: FulfillmentZone): boolean {
  return zone === "lahore_cold_chain";
}
