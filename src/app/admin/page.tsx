import { redirect } from "next/navigation";
import AdminOrderActions from "@/components/admin/AdminOrderActions";
import { getAdminUser } from "@/lib/auth/admin";
import { createAdminClient } from "@/lib/supabase/admin";

export default async function AdminPage() {
  const adminUser = await getAdminUser();
  if (!adminUser) redirect("/login");
  const supabase = createAdminClient();
  const [{ data: orders }, { data: payments }] = await Promise.all([
    supabase.from("orders").select("id, order_number, created_at, status, city, recipient_name, phone, total_rupees, payment_method").order("created_at", { ascending: false }).limit(100),
    supabase.from("payments").select("order_id, status, receipt_path, amount_rupees"),
  ]);
  const paymentByOrder = new Map((payments ?? []).map((payment) => [payment.order_id, payment]));
  const receiptLinks = new Map<string, string>();
  for (const payment of payments ?? []) {
    if (!payment.receipt_path) continue;
    const { data } = await supabase.storage.from("payment-receipts").createSignedUrl(payment.receipt_path, 600);
    if (data?.signedUrl) receiptLinks.set(payment.order_id, data.signedUrl);
  }

  return <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-ghee-amber">Operations</p>
    <h1 className="mt-2 font-display text-4xl font-semibold text-pail-blue">Orders</h1>
    <p className="mt-3 max-w-2xl leading-7 text-ink-muted">Review orders, verify bank-transfer screenshots, and move fulfilment statuses forward. No bank details are displayed here.</p>
    <div className="mt-8 space-y-4">
      {(orders ?? []).length === 0 ? <p className="rounded-2xl border border-border bg-surface p-6">No orders yet.</p> : (orders ?? []).map((order) => {
        const payment = paymentByOrder.get(order.id);
        const receiptUrl = receiptLinks.get(order.id);
        return <article key={order.id} className="rounded-2xl border border-border bg-surface p-6 shadow-soft">
          <div className="flex flex-wrap items-start justify-between gap-4"><div><h2 className="font-display text-2xl font-semibold text-pail-blue">{order.order_number}</h2><p className="mt-1 text-sm text-ink-muted">{order.recipient_name} · {order.phone} · {order.city}</p><p className="mt-1 text-sm text-ink-muted">{new Intl.DateTimeFormat("en-PK", { dateStyle: "medium", timeStyle: "short" }).format(new Date(order.created_at))}</p></div><div className="text-right"><p className="font-semibold">PKR {order.total_rupees.toLocaleString("en-PK")}</p><p className="mt-1 text-sm capitalize text-ink-muted">{order.payment_method.replaceAll("_", " ")}</p></div></div>
          <p className="mt-4 text-sm text-ink-muted">Order: <strong className="capitalize">{order.status.replaceAll("_", " ")}</strong> · Payment: <strong className="capitalize">{payment?.status ?? "missing"}</strong></p>
          {receiptUrl && <a href={receiptUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex font-semibold text-pail-blue underline">Open payment screenshot</a>}
          <AdminOrderActions orderId={order.id} orderStatus={order.status} paymentStatus={payment?.status ?? "missing"} canReviewPayment={payment?.status === "submitted"} />
        </article>;
      })}
    </div>
  </main>;
}
