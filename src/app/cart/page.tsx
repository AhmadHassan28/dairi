"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import CartLine from "@/components/cart/CartLine";
import CartSummary from "@/components/cart/CartSummary";
import PerishableConflictNotice from "@/components/cart/PerishableConflictNotice";
import { getBlockedItems } from "@/lib/delivery";
import { useCartStore } from "@/store/cart";
import { useLocationStore } from "@/store/location";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const clear = useCartStore((state) => state.clear);
  const router = useRouter();
  const city = useLocationStore((state) => state.city);
  const blockedItems = getBlockedItems(items, city);
  const blockedIds = new Set(blockedItems.map((item) => item.variantId));
  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex items-end justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-[0.18em] text-olive">Almost yours</p><h1 className="mt-2 font-display text-4xl font-semibold text-pail-blue">Your cart</h1></div>{items.length > 0 && <button type="button" onClick={clear} className="min-h-11 px-3 text-sm font-semibold text-ink-muted underline underline-offset-4 hover:text-danger">Clear cart</button>}</div>
      {items.length === 0 ? <div className="mt-8 rounded-2xl border border-border bg-surface p-8 text-center"><p className="text-ink-muted">Your cart is empty.</p><Link href="/search" className="mt-5 inline-flex min-h-11 items-center rounded-full bg-pail-blue px-6 text-sm font-semibold text-white hover:bg-pail-blue-deep">Browse products</Link></div> : <div className="mt-8">{blockedItems.length > 0 && <PerishableConflictNotice />}<div className={blockedItems.length > 0 ? "mt-4" : ""}>{items.map((item) => <CartLine key={item.variantId} item={item} blocked={blockedIds.has(item.variantId)} />)}</div><div className="mt-6 space-y-5"><CartSummary items={items} /><button type="button" disabled={blockedItems.length > 0} onClick={() => router.push("/checkout")} className="flex min-h-12 w-full items-center justify-center rounded-full bg-pail-blue px-6 text-sm font-semibold text-white hover:bg-pail-blue-deep disabled:cursor-not-allowed disabled:opacity-50">Checkout</button>{blockedItems.length > 0 && <p className="text-sm text-danger">Resolve the delivery city conflict before checkout.</p>}</div></div>}
    </section>
  );
}

