import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminUser } from "@/lib/auth/admin";
import { createAdminClient } from "@/lib/supabase/admin";

const bodySchema = z.object({ status: z.enum(["pending_confirmation", "pending_payment", "confirmed", "preparing", "out_for_delivery", "delivered", "cancelled"]) });

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const adminUser = await getAdminUser();
  if (!adminUser) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid order status." }, { status: 400 });
  const { id } = await context.params;
  const { error } = await createAdminClient().from("orders").update({ status: parsed.data.status }).eq("id", id);
  if (error) return NextResponse.json({ error: "Order status could not be saved." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
