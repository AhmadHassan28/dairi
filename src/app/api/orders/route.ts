import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getCatalogProducts } from "@/lib/queries/catalog";
import { checkoutSchema } from "@/lib/validation/checkout";
import { enqueueOwnerAlert, retryFailedOwnerAlerts } from "@/lib/email/service";

const cartLineSchema = z.object({
  productId: z.string().trim().min(1),
  size: z.enum(["250g", "500g", "1kg"]),
  optionValue: z.string().trim().max(80).optional(),
  quantity: z.number().int().min(1).max(20),
});

const createOrderSchema = checkoutSchema.extend({
  idempotencyKey: z.string().uuid(),
  cart: z.array(cartLineSchema).min(1).max(20),
});

const attempts = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(key: string): boolean {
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
  if (isRateLimited(`checkout:${address}`)) {
    return NextResponse.json({ error: "Too many checkout attempts. Please try again shortly." }, { status: 429 });
  }

  const payload = createOrderSchema.safeParse(await request.json().catch(() => null));
  if (!payload.success) {
    return NextResponse.json({ error: "Please review the checkout details and try again." }, { status: 400 });
  }

  const input = payload.data;
  try {
    const products = await getCatalogProducts();
    const resolvedCart = input.cart.map((line) => {
      const product = products.find((candidate) => candidate.id === line.productId);
      const variant = product?.variants.find(
        (candidate) =>
          candidate.size === line.size &&
          (candidate.optionValue ?? undefined) === line.optionValue,
      );
      if (!product || !variant?.databaseId) throw new Error("Cart item is no longer available.");
      return {
        variant_id: variant.databaseId,
        quantity: line.quantity,
      };
    });

    const sessionClient = await createSupabaseServerClient();
    const { data: userResult } = await sessionClient.auth.getUser();
    const adminClient = createAdminClient();
    const { data, error } = await adminClient.rpc("create_order", {
      p_user_id: userResult.user?.id ?? (null as unknown as string),
      p_idempotency_key: input.idempotencyKey,
      p_recipient_name: input.customerName,
      p_phone: input.address.phone,
      p_city: input.address.city,
      p_address: {
        area: input.address.areaOrSector,
        street: input.address.street,
        house_number: input.address.houseNumber,
        landmark: input.address.landmark ?? null,
        notes: input.address.notes ?? null,
        city: input.address.city,
        phone: input.address.phone,
      },
      p_payment_method: input.paymentMethod === "bank_transfer" ? "bank_transfer_raast" : "cod",
      p_cart: resolvedCart,
      p_delivery_slot_id: input.deliverySlotId,
    });

    if (error || !data?.[0]) {
      return NextResponse.json({ error: error?.message ?? "Unable to create the order." }, { status: 400 });
    }

    const order = data[0];
    void enqueueOwnerAlert(`order:${order.result_order_id}`, "owner_new_order", {
      orderNumber: order.result_order_number,
      customerName: input.customerName,
      phone: input.address.phone,
      city: input.address.city,
      address: [input.address.houseNumber, input.address.street, input.address.areaOrSector, input.address.landmark].filter(Boolean).join(", "),
      deliverySlot: input.deliverySlotId ?? "No chilled slot required",
      paymentMethod: input.paymentMethod === "bank_transfer" ? "bank_transfer_raast" : "cod",
      items: input.cart.map((line) => {
        const product = products.find((candidate) => candidate.id === line.productId);
        const variant = product?.variants.find((candidate) => candidate.size === line.size && (candidate.optionValue ?? undefined) === line.optionValue);
        return { name: product?.name ?? line.productId, size: line.size, option: line.optionValue, quantity: line.quantity, unitPriceRupees: variant?.priceRupees ?? 0 };
      }),
      subtotalRupees: order.result_subtotal_rupees,
      deliveryFeeRupees: order.result_delivery_fee_rupees,
      totalRupees: order.result_total_rupees,
    }).catch(() => undefined);
    void retryFailedOwnerAlerts().catch(() => undefined);
    return NextResponse.json({
      orderId: order.result_order_id,
      orderNumber: order.result_order_number,
      subtotalRupees: order.result_subtotal_rupees,
      deliveryFeeRupees: order.result_delivery_fee_rupees,
      totalRupees: order.result_total_rupees,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to create the order.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
