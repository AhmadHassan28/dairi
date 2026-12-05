import { formatPKR } from "@/lib/format";
import type { CartItem } from "@/types/cart";
import { siteConfig } from "@/config/site";
import { getCartSubtotal, getOrderTotal } from "@/lib/order-totals";

export default function CartSummary({ items }: { items: CartItem[] }) {
  const subtotal = getCartSubtotal(items);
  return <div className="space-y-3 border-t border-border pt-4"><div className="flex items-center justify-between"><span className="font-semibold text-ink">Subtotal</span><span>{formatPKR(subtotal)}</span></div><div className="flex items-center justify-between text-sm"><span>Delivery fee</span><span>{formatPKR(siteConfig.deliveryFeeRupees)}</span></div><div className="flex items-center justify-between border-t border-border pt-3"><span className="font-semibold text-ink">Total</span><span className="font-display text-xl font-semibold text-pail-blue">{formatPKR(getOrderTotal(subtotal))}</span></div></div>;
}
