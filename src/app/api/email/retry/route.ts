import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { retryFailedOwnerAlerts } from "@/lib/email/service";

function secretMatches(received: string | null, expected: string | undefined): boolean {
  if (!received || !expected) return false;
  const left = Buffer.from(received);
  const right = Buffer.from(expected);
  return left.length === right.length && timingSafeEqual(left, right);
}

export async function POST(request: Request) {
  if (!secretMatches(request.headers.get("x-email-retry-secret"), process.env.EMAIL_RETRY_SECRET)) {
    return new NextResponse(null, { status: 401 });
  }
  await retryFailedOwnerAlerts();
  return NextResponse.json({ ok: true });
}
