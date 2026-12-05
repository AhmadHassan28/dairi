"use client";

import Link from "next/link";
import { useState } from "react";
import { ShoppingBag, X } from "lucide-react";
import CartLine from "@/components/cart/CartLine";
import CartSummary from "@/components/cart/CartSummary";
import PerishableConflictNotice from "@/components/cart/PerishableConflictNotice";
import { getBlockedItems } from "@/lib/delivery";
import { useCartStore } from "@/store/cart";
import { useLocationStore } from "@/store/location";

export default function CartDrawer() {
  const [open, setOpen] = useState(false);
  const items = useCartStore((state) => state.items);
  const city = useLocationStore((state) => state.city);
  const blockedItems = getBlockedItems(items, city);
  const blockedIds = new Set(blockedItems.map((item) => item.variantId));
  const count = items.reduce((total, item) => total + item.quantity, 0);
  return (
    <>
      <button type="button" aria-label={`Open cart, ${count} items`} aria-expanded={open} onClick={() => setOpen(true)} className="relative flex min-h-11 min-w-11 items-center justify-center rounded-full hover:bg-pail-blue-deep"><ShoppingBag aria-hidden="true" className="size-5" /><span className="absolute end-0 top-0 flex size-5 items-center justify-center rounded-full bg-honey-gold text-xs font-semibold text-ink">{count}</span></button>
      {open && <div className="fixed inset-0 z-50"><button type="button" aria-label="Close cart overlay" onClick={() => setOpen(false)} className="absolute inset-0 bg-ink/50" /><aside role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title" className="absolute inset-y-0 end-0 flex w-full max-w-md flex-col bg-surface shadow-soft"><div className="flex items-center justify-between border-b border-border p-5"><h2 id="cart-drawer-title" className="font-display text-2xl font-semibold text-pail-blue">Your cart</h2><button type="button" onClick={() => setOpen(false)} aria-label="Close cart" className="flex size-11 items-center justify-center rounded-full hover:bg-vanilla-cream"><X aria-hidden="true" /></button></div><div className="flex-1 overflow-y-auto px-5">{items.length === 0 ? <p className="py-10 text-center text-ink-muted">Your cart is waiting for something lovely.</p> : <>{blockedItems.length > 0 && <div className="py-5"><PerishableConflictNotice /></div>}{items.map((item) => <CartLine key={item.variantId} item={item} blocked={blockedIds.has(item.variantId)} />)}</>}</div>{items.length > 0 && <div className="space-y-4 border-t border-border p-5"><CartSummary items={items} /><Link onClick={() => setOpen(false)} href="/cart" className="flex min-h-11 items-center justify-center rounded-full border border-pail-blue text-sm font-semibold text-pail-blue hover:bg-vanilla-cream">View cart</Link><Link aria-disabled={blockedItems.length > 0} tabIndex={blockedItems.length > 0 ? -1 : 0} onClick={(event) => { if (blockedItems.length > 0) event.preventDefault(); else setOpen(false); }} href="/checkout" className={`flex min-h-11 items-center justify-center rounded-full bg-pail-blue text-sm font-semibold text-white hover:bg-pail-blue-deep ${blockedItems.length > 0 ? "cursor-not-allowed opacity-50" : ""}`}>Checkout</Link></div>}</aside></div>}
    </>
  );
}
