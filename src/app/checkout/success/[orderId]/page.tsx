"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";
import { getDemoOrders } from "@/lib/demo-orders";
import { formatPKR } from "@/lib/format";
import { getOrderTotal } from "@/lib/order-totals";
import { siteConfig } from "@/config/site";
import type { Order } from "@/types/order";

type Props = { params: Promise<{ orderId: string }> };

export default function CheckoutSuccessPage({ params }: Props) {
  const { orderId } = use(params);
  const [order, setOrder] = useState<Order | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setOrder(getDemoOrders().find((candidate) => candidate.id === orderId) ?? null);
      setLoaded(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [orderId]);

  const shareMessage = order
    ? `Dairi demo order ${order.orderNumber}: ${formatPKR(getOrderTotal(order.subtotalRupees))} total. This is a demo only; no real order was placed.`
    : "Dairi demo order. This is a demo only; no real order was placed.";
  const shareUrl = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="rounded-2xl border border-border bg-surface p-6 shadow-soft sm:p-9">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-ghee-amber">Demo confirmation</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-pail-blue">Thank you for trying Dairi</h1>
        {!loaded ? (
          <div role="status" className="mt-8 animate-pulse space-y-3"><div className="h-5 w-2/3 rounded bg-butter-tint"/><div className="h-24 rounded-2xl bg-canvas"/><span className="sr-only">Loading demo order details…</span></div>
        ) : !order ? (
          <div className="mt-6 rounded-xl bg-canvas p-5"><p className="font-semibold text-ink">This demo order is not available in this browser session.</p><p className="mt-2 text-sm text-ink-muted">Demo orders are kept only in the current browser tab and are not stored on a server.</p><Link href="/search" className="mt-4 inline-flex min-h-11 items-center font-semibold text-pail-blue underline">Continue shopping</Link></div>
        ) : (
          <>
            <p className="mt-3 text-ink-muted">Demo reference: <span className="font-semibold text-ink">{order.orderNumber}</span></p>
            <p className="mt-2 inline-flex rounded-full bg-vanilla-cream px-4 py-2 text-sm font-semibold text-ink">{order.status === "pending_payment" ? "Demo status: pending payment verification" : "Demo status: confirmed"}</p>

            <section aria-labelledby="order-lines-heading" className="mt-7">
              <h2 id="order-lines-heading" className="font-display text-xl font-semibold text-pail-blue">Order summary</h2>
              <ul className="mt-3 divide-y divide-border border-y border-border">
                {order.items.map((item) => <li key={item.variantId} className="flex justify-between gap-4 py-3 text-sm"><span>{item.productName}{item.optionValue ? ` · ${item.optionValue}` : ""} · {item.size} × {item.quantity}</span><span className="shrink-0 font-semibold">{formatPKR(item.unitPriceRupees * item.quantity)}</span></li>)}
              </ul>
              <dl className="mt-4 space-y-3">
                <div className="flex justify-between gap-4"><dt>Subtotal</dt><dd>{formatPKR(order.subtotalRupees)}</dd></div>
                <div className="flex justify-between gap-4"><dt>Delivery fee</dt><dd>{formatPKR(siteConfig.deliveryFeeRupees)}</dd></div>
                <div className="flex justify-between gap-4 border-t border-border pt-3 font-semibold"><dt>Total</dt><dd>{formatPKR(getOrderTotal(order.subtotalRupees))}</dd></div>
              </dl>
            </section>

            <section className="mt-7 grid gap-5 border-t border-border pt-6 sm:grid-cols-2">
              <div><h2 className="font-semibold text-ink">Delivery</h2><p className="mt-2 text-sm leading-6 text-ink-muted">{order.address.houseNumber}, {order.address.street}, {order.address.areaOrSector}, {order.address.city}</p><p className="mt-1 text-sm text-ink-muted">{order.phone}</p>{order.deliverySlot && <p className="mt-2 text-sm text-ink-muted">{order.deliverySlot.label}: {order.deliverySlot.startTime}–{order.deliverySlot.endTime} (demo slot)</p>}</div>
              <div><h2 className="font-semibold text-ink">Payment</h2><p className="mt-2 text-sm text-ink-muted">{order.paymentMethod === "cod" ? "Cash on Delivery" : "Bank Transfer / Raast"}</p>{order.paymentMethod === "bank_transfer" && <p className="mt-2 rounded-xl bg-vanilla-cream p-3 text-sm text-ink">TODO: verified bank and Raast details have not been provided. Do not transfer money using placeholder details. This demo order remains pending verification.</p>}</div>
            </section>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href={shareUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-full bg-pail-blue px-5 py-2.5 text-sm font-semibold text-white hover:bg-pail-blue-deep">Share order on WhatsApp</a>
              <Link href={`/track-order?order=${encodeURIComponent(order.orderNumber)}`} className="inline-flex min-h-11 items-center justify-center rounded-full border border-pail-blue px-5 text-sm font-semibold text-pail-blue hover:bg-vanilla-cream">Track this demo order</Link>
            </div>
          </>
        )}
        <p className="mt-7 rounded-xl bg-canvas p-4 text-sm leading-6 text-ink-muted">Demo only: no real order has been recorded, no delivery is scheduled and no payment has been taken. Order data remains in this browser session.</p>
      </div>
    </main>
  );
}
