import { formatPKR } from "@/lib/format";
import type { CartItem } from "@/types/cart";

export default function CartSummary({ items }: { items: CartItem[] }) {
  const subtotal = items.reduce((total, item) => total + item.unitPriceRupees * item.quantity, 0);
  return <div className="flex items-center justify-between border-t border-border pt-4"><span className="font-semibold text-ink">Subtotal</span><span className="font-display text-xl font-semibold text-pail-blue">{formatPKR(subtotal)}</span></div>;
}
