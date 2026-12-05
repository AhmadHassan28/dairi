"use client";

import Link from "next/link";
import { use, useState, type FormEvent } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { findDemoOrder, getDemoOrders } from "@/lib/demo-orders";
import { formatPKR } from "@/lib/format";
import { getOrderTotal } from "@/lib/order-totals";
import type { Order } from "@/types/order";

type Props = { searchParams: Promise<{ order?: string | string[] }> };

export default function TrackOrderPage({ searchParams }: Props) {
  const query = use(searchParams);
  const [orderNumber, setOrderNumber] = useState(typeof query.order === "string" ? query.order : "");
  const [phone, setPhone] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setOrder(null);
    setSearched(false);
    setLoading(true);
    window.setTimeout(() => {
      setOrder(findDemoOrder(getDemoOrders(), orderNumber, phone) ?? null);
      setLoading(false);
      setSearched(true);
    }, 250);
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-ghee-amber">Order updates</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-pail-blue">Track an order</h1>
      <p className="mt-3 leading-7 text-ink-muted">Enter the demo order reference and the phone number used at checkout. Demo orders are available only in the browser session where they were placed.</p>

      <form onSubmit={submit} className="mt-8 space-y-5 rounded-2xl border border-border bg-surface p-5 shadow-soft sm:p-7">
        <div className="space-y-1.5"><label htmlFor="orderNumber" className="text-sm font-semibold">Order number</label><Input id="orderNumber" autoComplete="off" value={orderNumber} onChange={(event) => setOrderNumber(event.target.value)} required placeholder="DEMO-…" /></div>
        <div className="space-y-1.5"><label htmlFor="phone" className="text-sm font-semibold">Checkout phone</label><Input id="phone" type="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} required placeholder="+92 3XX XXXXXXX" /></div>
        <Button type="submit" disabled={loading || !orderNumber.trim() || !phone.trim()}>{loading ? "Looking up demo order…" : "Find order"}</Button>
        <p className="text-sm text-ink-muted">This demo lookup runs only in this browser; it does not contact an order service.</p>
      </form>

      {loading && <div role="status" className="mt-6 animate-pulse rounded-2xl border border-border bg-surface p-6"><div className="h-5 w-1/2 rounded bg-butter-tint"/><div className="mt-4 h-4 w-full rounded bg-canvas"/><span className="sr-only">Searching demo orders…</span></div>}
      {!loading && searched && !order && <div role="status" className="mt-6 rounded-2xl border border-border bg-canvas p-6"><h2 className="font-semibold text-ink">No matching demo order found</h2><p className="mt-2 text-sm leading-6 text-ink-muted">Check the reference and phone number, and make sure you are using the same browser session where checkout was completed.</p></div>}
      {!loading && order && <section aria-labelledby="tracking-result" className="mt-6 rounded-2xl border border-border bg-surface p-6 shadow-soft"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 id="tracking-result" className="font-display text-2xl font-semibold text-pail-blue">{order.orderNumber}</h2><p className="mt-1 text-sm text-ink-muted">{new Intl.DateTimeFormat("en-PK", { dateStyle: "medium", timeStyle: "short" }).format(new Date(order.createdAt))}</p></div><span className="rounded-full bg-vanilla-cream px-4 py-2 text-sm font-semibold">{order.status.replaceAll("_", " ")}</span></div><div className="mt-5 flex justify-between border-t border-border pt-4"><span>Total · includes delivery</span><span className="font-semibold">{formatPKR(getOrderTotal(order.subtotalRupees))}</span></div><Link href={`/account/orders/${encodeURIComponent(order.id)}`} className="mt-5 inline-flex min-h-11 items-center font-semibold text-pail-blue underline">View demo order details</Link></section>}
    </main>
  );
}
