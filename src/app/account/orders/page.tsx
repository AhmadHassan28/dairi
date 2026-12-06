import Link from "next/link";
import { formatPKR } from "@/lib/format";
import { getAuthenticatedOrderSummaries } from "@/lib/queries/orders";

export const instant = false;

export default async function AccountOrdersPage() {
  const orders = await getAuthenticatedOrderSummaries();

  return <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
    <Link href="/account" className="text-sm font-semibold text-pail-blue underline">← Account</Link>
    <h1 className="mt-4 font-display text-4xl font-semibold text-pail-blue">Your orders</h1>
    <p className="mt-2 text-ink-muted">Orders connected to your signed-in account.</p>
    {orders.length === 0 ? <div className="mt-7 rounded-2xl border border-border bg-surface p-7 text-center shadow-soft"><h2 className="font-display text-2xl font-semibold text-pail-blue">No orders yet</h2><p className="mt-2 text-ink-muted">Guest orders can be tracked using the order number and checkout phone.</p><Link href="/search" className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-pail-blue px-5 text-sm font-semibold text-white hover:bg-pail-blue-deep">Browse products</Link></div> : <ul className="mt-7 space-y-4">{orders.map((order) => <li key={order.id} className="rounded-2xl border border-border bg-surface p-5 shadow-soft"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-semibold text-pail-blue">{order.orderNumber}</h2><p className="mt-1 text-sm text-ink-muted">{new Intl.DateTimeFormat("en-PK", { dateStyle: "medium", timeStyle: "short" }).format(new Date(order.createdAt))}</p></div><span className="rounded-full bg-vanilla-cream px-3 py-2 text-sm font-semibold capitalize">{order.status.replaceAll("_", " ")}</span></div><div className="mt-4 flex flex-wrap justify-between gap-3 border-t border-border pt-4 text-sm"><span>{order.itemCount} line item{order.itemCount === 1 ? "" : "s"} · {order.city}</span><span className="font-semibold">{formatPKR(order.totalRupees)} <span className="font-normal text-ink-muted">incl. delivery</span></span></div></li>)}</ul>}
    <div className="mt-7"><Link href="/track-order" className="inline-flex min-h-11 items-center justify-center rounded-full border border-pail-blue bg-surface px-5 py-2.5 text-sm font-semibold text-pail-blue hover:bg-vanilla-cream">Track a guest order</Link></div>
  </main>;
}
