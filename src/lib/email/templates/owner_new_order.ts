import { escapeHtml, formatPKR, itemsHtml, shell, type OwnerNewOrderPayload } from "./common";

export function ownerNewOrderEmail(payload: OwnerNewOrderPayload) {
  const payment = payload.paymentMethod === "bank_transfer_raast" ? "Bank transfer / Raast" : "Cash on Delivery";
  const text = [`New order ${payload.orderNumber}`, `Customer: ${payload.customerName}`, `Phone: ${payload.phone}`, `City: ${payload.city}`, `Address: ${payload.address}`, `Delivery slot: ${payload.deliverySlot}`, `Payment: ${payment}`, ...payload.items.map((item) => `${item.name} ${item.size} x ${item.quantity}`), `Subtotal: ${formatPKR(payload.subtotalRupees)}`, `Delivery: ${formatPKR(payload.deliveryFeeRupees)}`, `Total: ${formatPKR(payload.totalRupees)}`].join("\n");
  const html = shell("New order received", `<h2>Order ${escapeHtml(payload.orderNumber)}</h2><p><strong>${escapeHtml(payload.customerName)}</strong><br>${escapeHtml(payload.phone)}<br>${escapeHtml(payload.city)} — ${escapeHtml(payload.address)}</p><p><strong>Delivery:</strong> ${escapeHtml(payload.deliverySlot)}<br><strong>Payment:</strong> ${escapeHtml(payment)}</p>${itemsHtml(payload.items)}<hr><p>Subtotal: ${formatPKR(payload.subtotalRupees)}<br>Delivery: ${formatPKR(payload.deliveryFeeRupees)}<br><strong>Total: ${formatPKR(payload.totalRupees)}</strong></p>`);
  return { subject: `New Dairi order ${payload.orderNumber}`, html, text };
}
