export type EmailItem = { name: string; size: string; option?: string; quantity: number; unitPriceRupees: number };

export type OwnerNewOrderPayload = {
  orderNumber: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  deliverySlot: string;
  paymentMethod: string;
  items: EmailItem[];
  subtotalRupees: number;
  deliveryFeeRupees: number;
  totalRupees: number;
};

export type ReceiptPayload = { orderNumber: string; phone: string; path: string };
export type LowStockPayload = { variants: Array<{ name: string; size: string; remaining: string }> };
export type ReplacementPayload = { orderNumber: string; phone: string; reason: string };

export function escapeHtml(value: string): string {
  return value.replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;",
  })[character] ?? character);
}

export function formatPKR(value: number): string {
  return `PKR ${value.toLocaleString("en-PK")}`;
}

export function shell(title: string, body: string): string {
  return `<!doctype html><html><body style="margin:0;background:#FFF3DC;color:#1F2433;font-family:Arial,sans-serif"><div style="max-width:680px;margin:24px auto;background:#fff;padding:28px;border-radius:16px"><div style="background:#1B2AA8;color:#fff;padding:18px 22px;border-radius:12px"><strong style="font-size:24px">dairi<span style="color:#F59E0B">&bull;</span></strong><div style="color:#FFF3DC;margin-top:8px">${escapeHtml(title)}</div></div><div style="padding:22px 4px;line-height:1.6">${body}</div></div></body></html>`;
}

export function itemsHtml(items: EmailItem[]): string {
  return `<ul>${items.map((item) => `<li>${escapeHtml(item.name)} - ${escapeHtml(item.size)}${item.option ? ` (${escapeHtml(item.option)})` : ""} x ${item.quantity} - ${formatPKR(item.unitPriceRupees * item.quantity)}</li>`).join("")}</ul>`;
}
