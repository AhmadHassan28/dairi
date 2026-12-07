import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { normalizePakistanPhone } from "@/lib/validation/address";
import { enqueueOwnerAlert } from "@/lib/email/service";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp", "application/pdf"]);
function normalizePhone(value: string) {
  return normalizePakistanPhone(value)?.replace(/\s/g, "") ?? value.replace(/\s|-/g, "");
}

export async function POST(request: Request) {
  const formData = await request.formData();
  const orderNumber = String(formData.get("orderNumber") ?? "").trim().toUpperCase();
  const phone = String(formData.get("phone") ?? "").trim();
  const file = formData.get("file");

  if (!orderNumber || !normalizePakistanPhone(phone) || !(file instanceof File)) {
    return NextResponse.json({ error: "Enter valid receipt details." }, { status: 400 });
  }
  if (!allowedTypes.has(file.type) || file.size < 1 || file.size > MAX_FILE_SIZE) {
    return NextResponse.json({ error: "Upload a JPG, PNG, WEBP, or PDF up to 5 MB." }, { status: 400 });
  }

  const supabase = createAdminClient();
  const { data: order } = await supabase
    .from("orders")
    .select("id, phone, payment_method, status")
    .eq("order_number", orderNumber)
    .maybeSingle();

  const genericNotFound = NextResponse.json({ error: "Order not found." }, { status: 404 });
  if (!order || normalizePhone(order.phone) !== normalizePhone(phone) || order.payment_method !== "bank_transfer_raast") {
    return genericNotFound;
  }
  if (order.status === "cancelled" || order.status === "delivered") {
    return NextResponse.json({ error: "This order cannot accept a receipt." }, { status: 409 });
  }

  const extension = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "upload";
  const path = `${order.id}/${crypto.randomUUID()}.${extension}`;
  const { error: uploadError } = await supabase.storage
    .from("payment-receipts")
    .upload(path, await file.arrayBuffer(), { contentType: file.type, upsert: false });
  if (uploadError) return NextResponse.json({ error: "Receipt upload failed." }, { status: 500 });

  const { error: updateError } = await supabase
    .from("payments")
    .update({ receipt_path: path, status: "submitted" })
    .eq("order_id", order.id)
    .in("status", ["pending", "rejected"]);
  if (updateError) {
    await supabase.storage.from("payment-receipts").remove([path]);
    return NextResponse.json({ error: "Receipt could not be linked to the order." }, { status: 500 });
  }

  void enqueueOwnerAlert(`receipt:${order.id}:${path}`, "owner_receipt_uploaded", { orderNumber, phone, path }).catch(() => undefined);

  return NextResponse.json({ ok: true, message: "Receipt uploaded for review." });
}
