import { createSupabaseServerClient } from "@/lib/supabase/server";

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
