import "server-only";

import { Resend } from "resend";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  ownerLowStockEmail,
  ownerNewOrderEmail,
  ownerReceiptUploadedEmail,
  ownerReplacementRequestedEmail,
  type LowStockPayload,
  type OwnerNewOrderPayload,
  type ReceiptPayload,
  type ReplacementPayload,
} from "@/lib/email/templates";

type EmailEventType = "owner_new_order" | "owner_receipt_uploaded" | "owner_low_stock" | "owner_replacement_requested";
type EmailPayload = OwnerNewOrderPayload | ReceiptPayload | LowStockPayload | ReplacementPayload;
type OutboxRow = { id: string; event_type: EmailEventType; to_email: string; payload: EmailPayload; attempts: number };

function configured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM && process.env.OWNER_NOTIFY_EMAIL);
}

function render(eventType: EmailEventType, payload: EmailPayload) {
  switch (eventType) {
    case "owner_new_order": return ownerNewOrderEmail(payload as OwnerNewOrderPayload);
    case "owner_receipt_uploaded": return ownerReceiptUploadedEmail(payload as ReceiptPayload);
    case "owner_low_stock": return ownerLowStockEmail(payload as LowStockPayload);
    case "owner_replacement_requested": return ownerReplacementRequestedEmail(payload as ReplacementPayload);
  }
}

async function sendOutboxRow(row: OutboxRow): Promise<void> {
  const admin = createAdminClient();
  try {
    const email = render(row.event_type, row.payload);
    const result = await new Resend(process.env.RESEND_API_KEY!).emails.send({
      from: process.env.EMAIL_FROM!,
      to: row.to_email,
      subject: email.subject,
      html: email.html,
      text: email.text,
    });
    if (result.error) throw new Error(result.error.message);
    await admin.from("email_outbox").update({ status: "sent", sent_at: new Date().toISOString(), last_error: null }).eq("id", row.id);
  } catch (error) {
    const message = error instanceof Error ? error.message.slice(0, 1000) : "Email provider error";
    await admin.from("email_outbox").update({ status: "failed", attempts: Math.min(row.attempts + 1, 5), last_error: message }).eq("id", row.id);
  }
}

export async function enqueueOwnerAlert(eventKey: string, eventType: EmailEventType, payload: EmailPayload): Promise<void> {
  if (!configured()) return;
  const admin = createAdminClient();
  const { data, error } = await admin.from("email_outbox").insert({
    event_key: eventKey,
    event_type: eventType,
    to_email: process.env.OWNER_NOTIFY_EMAIL!,
    payload,
  }).select("id, event_type, to_email, payload, attempts").single();
  if (error) {
    if (error.code === "23505") return;
    return;
  }
  await sendOutboxRow(data as OutboxRow);
}

export async function retryFailedOwnerAlerts(): Promise<void> {
  if (!configured()) return;
  const admin = createAdminClient();
  const { data } = await admin.from("email_outbox").select("id, event_type, to_email, payload, attempts").in("status", ["pending", "failed"]).lt("attempts", 5).order("created_at", { ascending: true }).limit(20);
  for (const row of (data ?? []) as OutboxRow[]) await sendOutboxRow(row);
}

export function isCustomerEmailEnabled(): boolean {
  return process.env.EMAIL_CUSTOMER_ENABLED === "true";
}
