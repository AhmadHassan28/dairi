"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";
import { getDemoOrders } from "@/lib/demo-orders";
import { formatPKR } from "@/lib/format";
import { getOrderTotal } from "@/lib/order-totals";
import { siteConfig } from "@/config/site";
import type { Order } from "@/types/order";

type Props = { params: Promise<{ id: string }> };
const statusSteps = ["pending_payment", "confirmed", "preparing", "delivered"] as const;
const statusLabels: Record<(typeof statusSteps)[number], string> = { pending_payment: "Payment review", confirmed: "Confirmed", preparing: "Preparing", delivered: "Delivered" };

export default function AccountOrderDetailPage({ params }: Props) {
  const { id } = use(params);
  const [order, setOrder] = useState<Order | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => { setOrder(getDemoOrders().find((item) => item.id === id) ?? null); setLoaded(true); }, 0);
    return () => window.clearTimeout(timer);
  }, [id]);

  const progressSteps = order?.paymentMethod === "bank_transfer" ? statusSteps : statusSteps.filter((step) => step !== "pending_payment");
  const currentProgressIndex = order ? progressSteps.findIndex((step) => step === order.status) : -1;

  return <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
    <Link href="/account/orders" className="text-sm font-semibold text-pail-blue underline">← Demo orders</Link>
    {!loaded ? <div role="status" className="mt-6 animate-pulse space-y-4"><div className="h-8 w-2/3 rounded bg-butter-tint"/><div className="h-60 rounded-2xl bg-canvas"/><span className="sr-only">Loading demo order…</span></div> : !order ? <section className="mt-6 rounded-2xl border border-border bg-surface p-7"><h1 className="font-display text-3xl font-semibold text-pail-blue">Demo order not found</h1><p className="mt-3 text-ink-muted">This order may belong to another browser session or may no longer be available.</p><Link href="/track-order" className="mt-5 inline-flex min-h-11 items-center font-semibold text-pail-blue underline">Try order lookup</Link></section> : <>
      <p className="mt-5 text-sm font-semibold uppercase tracking-[0.16em] text-ghee-amber">Demo order detail</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-pail-blue">{order.orderNumber}</h1>
      <p className="mt-2 text-sm text-ink-muted">Placed {new Intl.DateTimeFormat("en-PK", { dateStyle: "long", timeStyle: "short" }).format(new Date(order.createdAt))}</p>
      <section className="mt-6 rounded-2xl border border-border bg-surface p-6 shadow-soft"><h2 className="font-display text-xl font-semibold text-pail-blue">Demo progress</h2>{order.status === "cancelled" ? <p className="mt-4 rounded-xl bg-danger/5 p-4 font-semibold text-danger">Demo order cancelled</p> : <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{progressSteps.map((step, index) => { const active = currentProgressIndex >= index; return <li key={step} className={`rounded-xl border p-4 ${active ? "border-meadow-green bg-meadow-green/5" : "border-border bg-canvas"}`}><span className="text-sm font-semibold">{statusLabels[step]}</span><span className={`mt-2 block text-sm ${active ? "text-meadow-green" : "text-ink-muted"}`}>{active ? "Demo milestone" : "Not reached"}</span></li>;})}</ol>}<p className="mt-4 text-sm text-ink-muted">This is a sample status only, not a live delivery update.</p></section>
      <div className="mt-5 grid gap-5 lg:grid-cols-2"><section className="rounded-2xl border border-border bg-surface p-6"><h2 className="font-display text-xl font-semibold text-pail-blue">Items</h2><ul className="mt-4 divide-y divide-border">{order.items.map((item) => <li key={item.variantId} className="flex justify-between gap-3 py-3 text-sm"><span>{item.productName}{item.optionValue ? ` · ${item.optionValue}` : ""} · {item.size} × {item.quantity}</span><span className="shrink-0 font-semibold">{formatPKR(item.unitPriceRupees * item.quantity)}</span></li>)}</ul><dl className="mt-3 space-y-2 border-t border-border pt-4 text-sm"><div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPKR(order.subtotalRupees)}</dd></div><div className="flex justify-between"><dt>Delivery fee</dt><dd>{formatPKR(siteConfig.deliveryFeeRupees)}</dd></div><div className="flex justify-between border-t border-border pt-3 font-semibold"><dt>Total</dt><dd>{formatPKR(getOrderTotal(order.subtotalRupees))}</dd></div></dl></section>
        <section className="space-y-5"><div className="rounded-2xl border border-border bg-surface p-6"><h2 className="font-display text-xl font-semibold text-pail-blue">Delivery details</h2><p className="mt-3 text-sm leading-6 text-ink-muted">{order.customerName}<br/>{order.address.houseNumber}, {order.address.street}<br/>{order.address.areaOrSector}, {order.address.city}<br/>{order.phone}</p>{order.deliverySlot && <p className="mt-3 text-sm text-ink-muted">{order.deliverySlot.label} · {order.deliverySlot.startTime}–{order.deliverySlot.endTime} (demo slot)</p>}</div><div className="rounded-2xl border border-border bg-surface p-6"><h2 className="font-display text-xl font-semibold text-pail-blue">Payment</h2><p className="mt-3 text-sm text-ink-muted">{order.paymentMethod === "cod" ? "Cash on Delivery" : "Bank Transfer / Raast"} · {order.status === "pending_payment" ? "pending verification" : "demo confirmed"}</p>{order.paymentMethod === "bank_transfer" && <p className="mt-3 text-sm text-ink-muted">Bank/Raast details are not configured. Do not send payment using placeholder information.</p>}</div></section></div>
      <p className="mt-6 rounded-xl bg-vanilla-cream p-4 text-sm leading-6 text-ink">Demo only. No real order, payment, or delivery tracking has been created.</p>
    </>}
  </main>;
}
