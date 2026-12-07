"use client";

import { useState } from "react";

type Props = { orderId: string; orderStatus: string; paymentStatus: string; canReviewPayment: boolean };
const statuses = ["pending_confirmation", "pending_payment", "confirmed", "preparing", "out_for_delivery", "delivered", "cancelled"];

export default function AdminOrderActions({ orderId, orderStatus, paymentStatus, canReviewPayment }: Props) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function update(path: string, body: unknown) {
    setBusy(true); setMessage("");
    const response = await fetch(`/api/admin/orders/${orderId}/${path}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    const result = await response.json().catch(() => ({})) as { error?: string };
    setMessage(response.ok ? "Saved. Refresh to see the latest state." : result.error ?? "Could not save.");
    setBusy(false);
  }
  return <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-4">
    <select aria-label="Order status" defaultValue={orderStatus} disabled={busy} onChange={(event) => void update("status", { status: event.target.value })} className="min-h-10 rounded-lg border border-border bg-white px-3 text-sm">{statuses.map((status) => <option key={status} value={status}>{status.replaceAll("_", " ")}</option>)}</select>
    {canReviewPayment && <><button type="button" disabled={busy} onClick={() => void update("payment", { status: "verified" })} className="min-h-10 rounded-full bg-olive px-4 text-sm font-semibold text-white">Verify screenshot</button><button type="button" disabled={busy} onClick={() => void update("payment", { status: "rejected" })} className="min-h-10 rounded-full border border-danger px-4 text-sm font-semibold text-danger">Reject screenshot</button></>}
    <span className="text-sm text-ink-muted" role="status">{message || `Payment: ${paymentStatus}`}</span>
  </div>;
}
