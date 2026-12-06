import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";

const lookupSchema = z.object({ orderNumber: z.string().trim().min(1).max(64), phone: z.string().trim().min(10).max(20) });
const attempts = new Map<string, { count: number; resetAt: number }>();

function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  const local = digits.startsWith("92") ? digits.slice(2) : digits.replace(/^0/, "");
  return `+92 ${local.slice(0, 3)} ${local.slice(3)}`;
}

function limited(key: string): boolean {
  const now = Date.now();
  const current = attempts.get(key);
  if (!current || current.resetAt <= now) {
    attempts.set(key, { count: 1, resetAt: now + 60_000 });
    return false;
  }
  current.count += 1;
  return current.count > 5;
}

export async function POST(request: Request) {
  const requestHeaders = await headers();
  const address = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const genericError = { error: "Order not found. Check the order number and phone number and try again." };
  if (limited(`track:${address}`)) return NextResponse.json(genericError, { status: 404 });
  const input = lookupSchema.safeParse(await request.json().catch(() => null));
  if (!input.success) return NextResponse.json(genericError, { status: 404 });

  const supabase = createAdminClient();
  const { data, error } = await supabase.from("orders").select("id, order_number, created_at, status, city, subtotal_rupees, delivery_fee_rupees, total_rupees").eq("order_number", input.data.orderNumber.toUpperCase()).eq("phone", normalizePhone(input.data.phone)).maybeSingle();
  if (error || !data) return NextResponse.json(genericError, { status: 404 });
  return NextResponse.json({ id: data.id, orderNumber: data.order_number, createdAt: data.created_at, status: data.status, city: data.city, subtotalRupees: data.subtotal_rupees, deliveryFeeRupees: data.delivery_fee_rupees, totalRupees: data.total_rupees });
}
