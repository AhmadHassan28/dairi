import { escapeHtml, shell, type ReplacementPayload } from "./common";

export function ownerReplacementRequestedEmail(payload: ReplacementPayload) {
  return { subject: `Replacement requested for ${payload.orderNumber}`, html: shell("Replacement requested", `<p>Order: <strong>${escapeHtml(payload.orderNumber)}</strong><br>Phone: ${escapeHtml(payload.phone)}</p><p>${escapeHtml(payload.reason)}</p>`), text: `Replacement requested for ${payload.orderNumber}\nPhone: ${payload.phone}\nReason: ${payload.reason}` };
}
