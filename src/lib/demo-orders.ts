import type { Order, SavedAddress } from "@/types/order";

export const DEMO_ORDERS_KEY = "dairi-demo-orders";
export const DEMO_ADDRESSES_KEY = "dairi-demo-addresses";

export function normalizePhone(phone: string): string {
  return phone.replace(/\D/g, "").replace(/^92/, "0");
}

export function findDemoOrder(orders: Order[], orderNumber: string, phone: string): Order | undefined {
  const normalizedOrderNumber = orderNumber.trim().toLocaleUpperCase("en");
  const normalizedPhone = normalizePhone(phone);
  if (!normalizedOrderNumber || !normalizedPhone) return undefined;
  return orders.find((order) => order.orderNumber.toLocaleUpperCase("en") === normalizedOrderNumber
    && normalizePhone(order.phone) === normalizedPhone);
}

function readList<T>(key: string): T[] {
  try {
    const stored: unknown = JSON.parse(window.sessionStorage.getItem(key) ?? "[]");
    return Array.isArray(stored) ? stored as T[] : [];
  } catch {
    return [];
  }
}

export function getDemoOrders(): Order[] {
  return readList<Order>(DEMO_ORDERS_KEY);
}

export function saveDemoOrder(order: Order): void {
  const orders = getDemoOrders().filter((saved) => saved.id !== order.id);
  window.sessionStorage.setItem(DEMO_ORDERS_KEY, JSON.stringify([order, ...orders]));
}

export function getSavedAddresses(): SavedAddress[] {
  try {
    const stored: unknown = JSON.parse(window.localStorage.getItem(DEMO_ADDRESSES_KEY) ?? "[]");
    return Array.isArray(stored) ? stored as SavedAddress[] : [];
  } catch {
    return [];
  }
}

export function saveAddress(address: SavedAddress): void {
  const addresses = getSavedAddresses().filter((saved) => saved.id !== address.id);
  window.localStorage.setItem(DEMO_ADDRESSES_KEY, JSON.stringify([address, ...addresses]));
}

export function removeSavedAddress(id: string): void {
  window.localStorage.setItem(DEMO_ADDRESSES_KEY, JSON.stringify(getSavedAddresses().filter((address) => address.id !== id)));
}
