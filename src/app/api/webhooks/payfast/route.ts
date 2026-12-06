import { handlePaymentWebhook } from "@/lib/payments/webhook";

export async function POST(request: Request) {
  return handlePaymentWebhook(request, "payfast", process.env.PAYFAST_SECRET);
}
