"use client";

import Link from "next/link";
import { use, useState, type FormEvent } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { formatPKR } from "@/lib/format";
import { createWhatsAppLink } from "@/lib/whatsapp";

type Props = { searchParams: Promise<{ order?: string | string[] }> };
type TrackedOrder = { id: string; orderNumber: string; createdAt: string; status: string; city: string; totalRupees: number };

export default function TrackOrderPage({ searchParams }: Props) {
  const query = use(searchParams);
  const [orderNumber, setOrderNumber] = useState(typeof query.order === "string" ? query.order : "");
  const [phone, setPhone] = useState("");
  const [order, setOrder] = useState<TrackedOrder | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setOrder(null);
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/orders/track", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ orderNumber, phone }) });
      const result = await response.json() as TrackedOrder | { error?: string };
      if (!response.ok) throw new Error("error" in result && result.error ? result.error : "Order not found. Check the order number and phone number and try again.");
      setOrder(result as TrackedOrder);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Order not found. Check the order number and phone number and try again.");
    } finally {
      setLoading(false);
    }
  }

  return <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-ghee-amber">Order updates</p>
    <h1 className="mt-2 font-display text-4xl font-semibold text-pail-blue">Track an order</h1>
    <p className="mt-3 leading-7 text-ink-muted">Enter the order number and phone number used at checkout.</p>
    <form onSubmit={submit} className="mt-8 space-y-5 rounded-2xl border border-border bg-surface p-5 shadow-soft sm:p-7">
      <div className="space-y-1.5"><label htmlFor="orderNumber" className="text-sm font-semibold">Order number</label><Input id="orderNumber" autoComplete="off" value={orderNumber} onChange={(event) => setOrderNumber(event.target.value)} required placeholder="DAI-..." /></div>
      <div className="space-y-1.5"><label htmlFor="phone" className="text-sm font-semibold">Checkout phone</label><Input id="phone" type="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} required placeholder="+92 3XX XXXXXXX" /></div>
      <Button type="submit" disabled={loading || !orderNumber.trim() || !phone.trim()}>{loading ? "Looking up order..." : "Find order"}</Button>
      <p className="text-sm text-ink-muted">For privacy, the same not-found message is shown when either detail does not match.</p>
    </form>
    {loading && <div role="status" className="mt-6 animate-pulse rounded-2xl border border-border bg-surface p-6"><div className="h-5 w-1/2 rounded bg-butter-tint"/><span className="sr-only">Searching orders...</span></div>}
    {!loading && error && <div role="status" className="mt-6 rounded-2xl border border-border bg-canvas p-6"><h2 className="font-semibold text-ink">{error}</h2></div>}
    {!loading && order && <section aria-labelledby="tracking-result" className="mt-6 rounded-2xl border border-border bg-surface p-6 shadow-soft"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 id="tracking-result" className="font-display text-2xl font-semibold text-pail-blue">{order.orderNumber}</h2><p className="mt-1 text-sm text-ink-muted">{new Intl.DateTimeFormat("en-PK", { dateStyle: "medium", timeStyle: "short" }).format(new Date(order.createdAt))}</p></div><span className="rounded-full bg-vanilla-cream px-4 py-2 text-sm font-semibold">{order.status.replaceAll("_", " ")}</span></div><div className="mt-5 flex justify-between border-t border-border pt-4"><span>Total - includes delivery</span><span className="font-semibold">{formatPKR(order.totalRupees)}</span></div><p className="mt-3 text-sm text-ink-muted">Delivery city: {order.city}</p><div className="mt-5 flex flex-wrap gap-4"><Link href="/search" className="inline-flex min-h-11 items-center font-semibold text-pail-blue underline">Continue shopping</Link>{(() => { const link = createWhatsAppLink(`Hi Dairi, I have a question about order ${order.orderNumber} (${formatPKR(order.totalRupees)}).`); return link ? <a href={link} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center font-semibold text-pail-blue underline">Chat about this order</a> : null; })()}</div></section>}
  </main>;
}
