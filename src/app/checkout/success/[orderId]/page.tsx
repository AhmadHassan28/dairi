"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { formatPKR } from "@/lib/format";
import { getOrderTotal } from "@/lib/order-totals";

type Props = { params: Promise<{ orderId: string }> };

export default function CheckoutSuccessPage({ params }: Props) {
  const { orderId } = use(params);
  const [subtotal, setSubtotal] = useState<number | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const stored = Number(sessionStorage.getItem("dairi-demo-order-subtotal"));
      if (Number.isInteger(stored) && stored >= 0) setSubtotal(stored);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-border bg-surface p-6 shadow-soft sm:p-9">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-ghee-amber">Demo confirmation</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-pail-blue">Thank you</h1>
        <p className="mt-3 text-ink-muted">Demo order reference: <span className="font-semibold text-ink">{orderId}</span></p>
        {subtotal === null && <p className="mt-6 text-sm text-ink-muted">This demo subtotal is available only in the browser session that placed the order.</p>}
        <dl className="mt-6 space-y-3 border-t border-border pt-5">
          {subtotal !== null && <div className="flex justify-between gap-4"><dt>Subtotal</dt><dd className="font-semibold">{formatPKR(subtotal)}</dd></div>}
          <div className="flex justify-between gap-4"><dt>Delivery fee</dt><dd className="font-semibold">{formatPKR(siteConfig.deliveryFeeRupees)}</dd></div>
          {subtotal !== null && <div className="flex justify-between gap-4 border-t border-border pt-3 font-semibold"><dt>Total</dt><dd>{formatPKR(getOrderTotal(subtotal))}</dd></div>}
        </dl>
        <p className="mt-5 rounded-xl bg-vanilla-cream p-4 text-sm text-ink">This is a demonstration only. No real order has been recorded and no payment has been taken.</p>
        <Link href="/search" className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-pail-blue px-6 text-sm font-semibold text-white hover:bg-pail-blue-deep">Continue shopping</Link>
      </div>
    </section>
  );
}
