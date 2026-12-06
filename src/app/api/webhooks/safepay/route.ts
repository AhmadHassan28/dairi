import { handlePaymentWebhook } from "@/lib/payments/webhook";

export async function POST(request: Request) {
  return handlePaymentWebhook(request, "safepay", process.env.SAFEPAY_SECRET);
}
