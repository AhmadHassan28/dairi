import { createHmac, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";

const paymentWebhookSchema = z.object({
  event_id: z.string().trim().min(1).max(200),
  order_id: z.string().uuid().optional(),
  order_number: z.string().trim().min(1).max(64).optional(),
  status: z.enum(["verified", "rejected"]),
  amount_rupees: z.number().int().nonnegative(),
}).refine((payload) => payload.order_id || payload.order_number, {
  message: "An order reference is required.",
});

function signaturesMatch(rawBody: string, signature: string, secret: string): boolean {
  const expected = createHmac("sha256", secret).update(rawBody).digest("hex");
  const provided = signature.replace(/^sha256=/i, "").trim();
  const expectedBuffer = Buffer.from(expected, "utf8");
  const providedBuffer = Buffer.from(provided, "utf8");
  return expectedBuffer.length === providedBuffer.length
    && timingSafeEqual(expectedBuffer, providedBuffer);
}

export async function handlePaymentWebhook(
  request: Request,
  provider: "safepay" | "payfast",
  secret: string | undefined,
): Promise<Response> {
  if (!secret) return Response.json({ error: "Payment provider is not enabled." }, { status: 503 });

  const rawBody = await request.text();
  const signature = request.headers.get("x-signature") ?? request.headers.get("x-webhook-signature");
  if (!signature || !signaturesMatch(rawBody, signature, secret)) {
    return Response.json({ error: "Invalid webhook signature." }, { status: 401 });
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(rawBody);
  } catch {
    return Response.json({ error: "Invalid webhook payload." }, { status: 400 });
  }
  const result = paymentWebhookSchema.safeParse(parsedBody);
  if (!result.success) return Response.json({ error: "Invalid webhook payload." }, { status: 400 });

  const payloadHash = createHmac("sha256", "dairi-webhook-payload").update(rawBody).digest("hex");
  const supabase = createAdminClient();
  const { data, error } = await supabase.rpc("process_payment_webhook", {
    p_provider: provider,
    p_event_id: result.data.event_id,
    p_payload_hash: payloadHash,
    // Supabase's generated RPC type cannot express the function's nullable
    // alternative order references, so the server boundary carries the null.
    p_order_id: result.data.order_id ?? (null as unknown as string),
    p_order_number: result.data.order_number ?? (null as unknown as string),
    p_status: result.data.status,
    p_amount_rupees: result.data.amount_rupees,
  });

  if (error) {
    console.error(`${provider} webhook processing failed`, error.message);
    return Response.json({ error: "Webhook could not be processed." }, { status: 400 });
  }

  const resultRow = Array.isArray(data) ? data[0] : data;
  return Response.json({ ok: true, duplicate: Boolean(resultRow?.duplicate_event) });
}
