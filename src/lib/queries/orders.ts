import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Json } from "@/types/database";

export type OrderSummary = {
  id: string;
  orderNumber: string;
  createdAt: string;
  status: string;
  city: string;
  subtotalRupees: number;
  deliveryFeeRupees: number;
  totalRupees: number;
  itemCount: number;
};

export type OrderDetail = OrderSummary & {
  recipientName: string;
  phone: string;
  paymentMethod: "cod" | "bank_transfer_raast";
  address: Record<string, string | null>;
  deliverySlotId: string | null;
  items: Array<{ id: string; productName: string; size: string; option: string | null; quantity: number; unitPriceRupees: number; lineTotalRupees: number }>;
};

function addressRecord(value: Json): Record<string, string | null> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, typeof entry === "string" ? entry : null]));
}

export async function getAuthenticatedOrderDetail(id: string): Promise<OrderDetail | null> {
  const supabase = await createSupabaseServerClient();
  const { data: userResult } = await supabase.auth.getUser();
  if (!userResult.user) return null;
  const { data: order, error: orderError } = await supabase.from("orders").select("id, order_number, created_at, status, city, subtotal_rupees, delivery_fee_rupees, total_rupees, recipient_name, phone, payment_method, address_snapshot, delivery_slot_id").eq("id", id).maybeSingle();
  if (orderError || !order) return null;
  const { data: items, error: itemsError } = await supabase.from("order_items").select("id, product_name_snapshot, size_snapshot, option_snapshot, quantity, unit_price_rupees, line_total_rupees").eq("order_id", id).order("created_at", { ascending: true });
  if (itemsError) throw new Error(`Unable to load order items: ${itemsError.message}`);
  return {
    id: order.id,
    orderNumber: order.order_number,
    createdAt: order.created_at,
    status: order.status,
    city: order.city,
    subtotalRupees: order.subtotal_rupees,
    deliveryFeeRupees: order.delivery_fee_rupees,
    totalRupees: order.total_rupees,
    itemCount: items?.length ?? 0,
    recipientName: order.recipient_name,
    phone: order.phone,
    paymentMethod: order.payment_method,
    address: addressRecord(order.address_snapshot),
    deliverySlotId: order.delivery_slot_id,
    items: (items ?? []).map((item) => ({ id: item.id, productName: item.product_name_snapshot, size: item.size_snapshot, option: item.option_snapshot, quantity: item.quantity, unitPriceRupees: item.unit_price_rupees, lineTotalRupees: item.line_total_rupees })),
  };
}

export async function getAuthenticatedOrderSummaries(): Promise<OrderSummary[]> {
  const supabase = await createSupabaseServerClient();
  const { data: userResult } = await supabase.auth.getUser();
  if (!userResult.user) return [];

  const [ordersResult, itemsResult] = await Promise.all([
    supabase.from("orders").select("id, order_number, created_at, status, city, subtotal_rupees, delivery_fee_rupees, total_rupees").order("created_at", { ascending: false }),
    supabase.from("order_items").select("order_id"),
  ]);
  if (ordersResult.error) throw new Error(`Unable to load orders: ${ordersResult.error.message}`);
  if (itemsResult.error) throw new Error(`Unable to load order items: ${itemsResult.error.message}`);

  const itemCounts = new Map<string, number>();
  for (const item of itemsResult.data ?? []) itemCounts.set(item.order_id, (itemCounts.get(item.order_id) ?? 0) + 1);

  return (ordersResult.data ?? []).map((order) => ({
    id: order.id,
    orderNumber: order.order_number,
    createdAt: order.created_at,
    status: order.status,
    city: order.city,
    subtotalRupees: order.subtotal_rupees,
    deliveryFeeRupees: order.delivery_fee_rupees,
    totalRupees: order.total_rupees,
    itemCount: itemCounts.get(order.id) ?? 0,
  }));
}
