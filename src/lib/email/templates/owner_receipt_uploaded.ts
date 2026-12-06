import { escapeHtml, shell, type ReceiptPayload } from "./common";

export function ownerReceiptUploadedEmail(payload: ReceiptPayload) {
  return { subject: `Receipt uploaded for ${payload.orderNumber}`, html: shell("Payment receipt uploaded", `<p>Receipt uploaded for order <strong>${escapeHtml(payload.orderNumber)}</strong>.</p><p>Phone: ${escapeHtml(payload.phone)}<br>Storage path: ${escapeHtml(payload.path)}</p>`), text: `Receipt uploaded for ${payload.orderNumber}\nPhone: ${payload.phone}\nStorage path: ${payload.path}` };
}
