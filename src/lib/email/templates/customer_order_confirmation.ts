import { escapeHtml, shell } from "./common";

export function customerOrderConfirmationEmail(orderNumber: string) {
  const safeOrderNumber = escapeHtml(orderNumber);
  return { subject: `Dairi order ${orderNumber}`, html: shell("Order received", `<p>Your Dairi order <strong>${safeOrderNumber}</strong> has been received.</p>`), text: `Your Dairi order ${orderNumber} has been received.` };
}
