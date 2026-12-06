import type { CartItem } from "./cart";

export type PaymentMethod = "cod" | "bank_transfer";
export type OrderStatus = "pending_payment" | "confirmed" | "preparing" | "delivered" | "cancelled";

export interface DeliverySlot {
  id: string;
  slotDate?: string;
  label: "Morning" | "Evening";
  startTime: string;
  endTime: string;
  cutOffAt: string;
  capacity: number;
  reserved: number;
  remainingCapacity?: number;
  isOpen?: boolean;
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
  deliveryFeeRupees: number;
  totalRupees: number;
  createdAt: string;
}

export interface SavedAddress {
  id: string;
  label: string;
  city: string;
  areaOrSector: string;
  street: string;
  houseNumber: string;
  landmark?: string;
  phone: string;
}
