import Link from "next/link";
import { notFound } from "next/navigation";
import ReceiptUpload from "@/components/checkout/ReceiptUpload";
import { siteConfig } from "@/config/site";
import { formatPKR } from "@/lib/format";
import { getAuthenticatedOrderDetail } from "@/lib/queries/orders";

export const instant = false;
type Props = { params: Promise<{ id: string }> };
const labels: Record<string, string> = { pending_confirmation: "Pending confirmation", pending_payment: "Payment review", confirmed: "Confirmed", preparing: "Preparing", out_for_delivery: "Out for delivery", delivered: "Delivered", cancelled: "Cancelled", replacement_requested: "Replacement requested", replaced: "Replaced" };

export default async function AccountOrderDetailPage({ params }: Props) {
  const { id } = await params;
  const order = await getAuthenticatedOrderDetail(id);
  if (!order) notFound();
  const address = order.address;
  const bankTransfer = order.paymentMethod === "bank_transfer_raast";

  return <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
    <Link href="/account/orders" className="text-sm font-semibold text-pail-blue underline">← Your orders</Link>
    <p className="mt-5 text-sm font-semibold uppercase tracking-[0.16em] text-ghee-amber">Live order detail</p>
    <h1 className="mt-2 font-display text-3xl font-semibold text-pail-blue">{order.orderNumber}</h1>
    <p className="mt-2 text-sm text-ink-muted">Placed {new Intl.DateTimeFormat("en-PK", { dateStyle: "long", timeStyle: "short" }).format(new Date(order.createdAt))}</p>
    <section className="mt-6 rounded-2xl border border-border bg-surface p-6 shadow-soft"><h2 className="font-display text-xl font-semibold text-pail-blue">Order status</h2><p className="mt-4 inline-flex rounded-full bg-vanilla-cream px-4 py-2 font-semibold">{labels[order.status] ?? order.status.replaceAll("_", " ")}</p>{order.deliverySlotId && <p className="mt-4 text-sm text-ink-muted">Lahore chilled delivery slot reserved. The slot is validated again when the order is created.</p>}</section>
    <div className="mt-5 grid gap-5 lg:grid-cols-2"><section className="rounded-2xl border border-border bg-surface p-6"><h2 className="font-display text-xl font-semibold text-pail-blue">Items</h2><ul className="mt-4 divide-y divide-border">{order.items.map((item) => <li key={item.id} className="flex justify-between gap-3 py-3 text-sm"><span>{item.productName}{item.option ? ` · ${item.option}` : ""} · {item.size} × {item.quantity}</span><span className="shrink-0 font-semibold">{formatPKR(item.lineTotalRupees)}</span></li>)}</ul><dl className="mt-3 space-y-2 border-t border-border pt-4 text-sm"><div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPKR(order.subtotalRupees)}</dd></div><div className="flex justify-between"><dt>Delivery fee</dt><dd>{formatPKR(order.deliveryFeeRupees)}</dd></div><div className="flex justify-between border-t border-border pt-3 font-semibold"><dt>Total</dt><dd>{formatPKR(order.totalRupees)}</dd></div></dl></section>
      <section className="space-y-5"><div className="rounded-2xl border border-border bg-surface p-6"><h2 className="font-display text-xl font-semibold text-pail-blue">Delivery details</h2><p className="mt-3 text-sm leading-6 text-ink-muted">{order.recipientName}<br/>{address.house_number ?? ""}, {address.street ?? ""}<br/>{address.area ?? ""}, {order.city}<br/>{order.phone}</p></div><div className="rounded-2xl border border-border bg-surface p-6"><h2 className="font-display text-xl font-semibold text-pail-blue">Payment</h2><p className="mt-3 text-sm text-ink-muted">{bankTransfer ? "Bank transfer / Raast" : "Cash on Delivery"} · {bankTransfer ? "pending verification" : "pending confirmation"}</p>{bankTransfer && <div className="mt-5"><ReceiptUpload orderNumber={order.orderNumber} phone={order.phone} /></div>}</div></section></div>
    <p className="mt-6 rounded-xl bg-vanilla-cream p-4 text-sm leading-6 text-ink">Order information is loaded from Supabase. Bank/Raast account details remain intentionally unconfigured until verified launch details are provided.</p>
  </main>;
}
