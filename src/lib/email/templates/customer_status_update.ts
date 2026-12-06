import { escapeHtml, shell } from "./common";

export function customerStatusUpdateEmail(orderNumber: string, status: string) {
  return { subject: `Dairi order ${orderNumber} update`, html: shell("Order update", `<p>Your order ${escapeHtml(orderNumber)} is now ${escapeHtml(status)}.</p>`), text: `Your order ${orderNumber} is now ${status}.` };
}
