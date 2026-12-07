import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminUser } from "@/lib/auth/admin";
import { createAdminClient } from "@/lib/supabase/admin";

const bodySchema = z.object({ status: z.enum(["verified", "rejected"]) });

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const adminUser = await getAdminUser();
  if (!adminUser) return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid payment decision." }, { status: 400 });
  const { id } = await context.params;
  const supabase = createAdminClient();
  const { error: paymentError } = await supabase.from("payments").update({ status: parsed.data.status, verified_at: parsed.data.status === "verified" ? new Date().toISOString() : null, verified_by: adminUser.id }).eq("order_id", id).eq("status", "submitted");
  if (paymentError) return NextResponse.json({ error: "Payment decision could not be saved." }, { status: 500 });
  if (parsed.data.status === "verified") {
    const { error: orderError } = await supabase.from("orders").update({ status: "confirmed" }).eq("id", id).eq("status", "pending_payment");
    if (orderError) return NextResponse.json({ error: "Payment was saved but order status could not be updated." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
