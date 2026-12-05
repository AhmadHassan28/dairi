import type { CartItem } from "./cart";

export type PaymentMethod = "cod" | "bank_transfer" | "card_or_wallet";
export type OrderStatus = "pending_payment" | "confirmed" | "preparing" | "delivered" | "cancelled";

export interface DeliverySlot {
  id: string;
  label: "Morning" | "Evening";
  startTime: string;
  endTime: string;
  cutOffAt: string;
  capacity: number;
  reserved: number;
}

export interface DeliveryAddress {
  city: string;
  areaOrSector: string;
  street: string;
  houseNumber: string;
  landmark?: string;
  notes?: string;
  phone: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  address: DeliveryAddress;
  items: CartItem[];
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  deliverySlot?: DeliverySlot;
  subtotalRupees: number;
  createdAt: string;
}
