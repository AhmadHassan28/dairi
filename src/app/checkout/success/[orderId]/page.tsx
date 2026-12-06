"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Bike, Check, MessageCircle, Snowflake } from "lucide-react";
import { MalaiCelebratingSvg } from "@/components/brand/MalaiIllustrations";
import { siteConfig } from "@/config/site";
import { getDemoOrders } from "@/lib/demo-orders";
import { formatPKR } from "@/lib/format";
import { getOrderTotal } from "@/lib/order-totals";
import { createWhatsAppLink } from "@/lib/whatsapp";
import type { Order } from "@/types/order";

type Props = { params: Promise<{ orderId: string }> };

export default function CheckoutSuccessPage({ params }: Props) {
  const { orderId } = use(params);
  const searchParams = useSearchParams();
  const realOrderNumber = searchParams.get("order");
  const realTotalRupees = Number(searchParams.get("total"));
  const [order, setOrder] = useState<Order | null>(null);
  const [loaded, setLoaded] = useState(Boolean(realOrderNumber));

  useEffect(() => {
    if (realOrderNumber) {
      return;
    }
    const timer = window.setTimeout(() => {
      setOrder(getDemoOrders().find((candidate) => candidate.id === orderId) ?? null);
      setLoaded(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [orderId, realOrderNumber]);

  const shareMessage = realOrderNumber
    ? `Dairi order ${realOrderNumber}: your order has been received.`
    : order
    ? `Dairi demo order ${order.orderNumber}: ${formatPKR(getOrderTotal(order.subtotalRupees))} total. This is a demo only; no real order was placed.`
    : "Dairi demo order. This is a demo only; no real order was placed.";
  const shareUrl = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;
  const confirmWhatsAppUrl = realOrderNumber && Number.isSafeInteger(realTotalRupees) && realTotalRupees >= 0
    ? createWhatsAppLink(`Hi Dairi, I placed order ${realOrderNumber} (${formatPKR(realTotalRupees)}). Please confirm.`)
    : null;

  return (
    <main
      id="top"
      className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12 py-8 sm:py-10 flex flex-col gap-10"
    >
      {!loaded ? (
        <div
          role="status"
          className="bg-card-surface border border-cream-border rounded-xl p-10 animate-pulse space-y-4"
        >
          <div className="h-8 w-1/3 rounded bg-butter-tint" />
          <div className="h-24 rounded-lg bg-vanilla-cream" />
          <span className="sr-only">Loading demo order details…</span>
        </div>
      ) : realOrderNumber ? (
        <section className="relative bg-pail-blue text-light-on-primary rounded-xl p-7 sm:p-8 lg:p-12 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
            <div className="lg:col-span-8 flex flex-col items-start gap-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-honey-gold text-ink-dark px-4 py-1.5 font-label text-label-md tabular-nums">
                Order #{realOrderNumber}
              </span>
              <h1 className="font-display text-display-xl-mobile md:text-display-xl text-light-on-primary">
                Order received!
              </h1>
              <p className="font-body text-body-lg text-vanilla-cream max-w-xl">
                Shukriya. Your order has been securely recorded. We will confirm the details before dispatch.
              </p>
              <p className="font-body text-body-md text-vanilla-cream max-w-xl">
                The final total includes the flat PKR 300 delivery fee. Keep this order number for support.
              </p>
            </div>
            <div className="lg:col-span-4 flex justify-center">
              <div className="w-44 h-44 sm:w-48 sm:h-48 flex items-center justify-center" aria-label="Malai calf celebrating with a honey drip">
                <MalaiCelebratingSvg />
              </div>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {confirmWhatsAppUrl && <a href={confirmWhatsAppUrl} target="_blank" rel="noreferrer" className="rounded-full bg-honey-gold text-ink-dark px-6 py-3.5 font-label text-label-lg">
              <MessageCircle className="mr-2 inline-block size-5" aria-hidden="true" />
              Confirm on WhatsApp
            </a>}
            <Link href="/track-order" className="rounded-full bg-honey-gold text-ink-dark px-6 py-3.5 font-label text-label-lg">
              Track your order
            </Link>
            <Link href="/search" className="rounded-full border-2 border-white text-white px-6 py-3.5 font-label text-label-lg">
              Continue shopping
            </Link>
          </div>
        </section>
      ) : !order ? (
        <section className="bg-card-surface border border-cream-border rounded-xl p-8 sm:p-12 text-center max-w-2xl mx-auto flex flex-col items-center gap-4 shadow-sm">
          <h1 className="font-display text-headline-lg text-ink-dark">
            This demo order is not available in this browser session
          </h1>
          <p className="font-body text-body-md text-ink-muted">
            Demo orders are kept only in the current browser tab and are not stored on a server.
          </p>
          <Link
            href="/search"
            className="rounded-full bg-honey-gold text-ink-dark px-8 py-3.5 font-label text-label-lg"
          >
            Continue shopping
          </Link>
        </section>
      ) : (
        <>
          {/* BIG BLOB HEADER "Order placed!" + MALAI CELEBRATING */}
          <section className="relative bg-pail-blue text-light-on-primary rounded-xl p-7 sm:p-8 lg:p-12 overflow-hidden">
            <div
              className="hidden md:block absolute -left-1 top-1/2 -translate-y-1/2 w-5 h-9 bg-canvas-bg rounded-r-full"
              aria-hidden="true"
            />
            <div
              className="hidden md:block absolute -right-1 top-1/2 -translate-y-1/2 w-5 h-9 bg-canvas-bg rounded-l-full"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
              <div className="lg:col-span-8 flex flex-col items-start gap-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-honey-gold text-ink-dark px-4 py-1.5 font-label text-label-md tabular-nums">
                  Demo Order #{order.orderNumber}
                </span>
                <h1 className="font-display text-display-xl-mobile md:text-display-xl text-light-on-primary">
                  Order placed!
                </h1>
                <p className="font-body text-body-lg text-vanilla-cream max-w-xl">
                  Shukriya, {order.customerName}! Your demo order is ready to review below.
                </p>
              </div>

              <div className="lg:col-span-4 flex justify-center">
                <div
                  className="w-44 h-44 sm:w-48 sm:h-48 flex items-center justify-center"
                  aria-label="Malai calf celebrating with a honey drip"
                >
                  <MalaiCelebratingSvg />
                </div>
              </div>
            </div>
          </section>

          {/* TWO-COLUMN SUMMARY + PAYMENT STATUS */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-card-surface border border-cream-border rounded-xl p-6 sm:p-7 flex flex-col gap-5 shadow-sm">
              <h2 className="font-display text-headline-md text-ink-dark">Order Summary</h2>

              <div className="flex flex-col gap-3 border-b border-cream-border pb-4">
                {order.items.map((item) => (
                  <div
                    key={item.variantId}
                    className="flex items-center justify-between gap-4"
                  >
                    <span className="font-body text-body-md text-ink-dark">
                      {item.productName} ({item.size}
                      {item.optionValue ? ` ${item.optionValue}` : ""}) × {item.quantity}
                    </span>
                    <span className="font-label text-label-md text-ink-dark tabular-nums shrink-0">
                      {formatPKR(item.unitPriceRupees * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-cream-border pb-4">
                <div>
                  <p className="font-label text-label-md text-ink-muted">Delivery address</p>
                  <p className="font-body text-body-md text-ink-dark">
                    {order.address.houseNumber}, {order.address.street},{" "}
                    {order.address.areaOrSector}, {order.address.city}
                  </p>
                  <p className="font-body text-sm text-ink-muted mt-1">{order.phone}</p>
                </div>
                <div>
                  <p className="font-label text-label-md text-ink-muted">Delivery slot</p>
                  <p className="font-body text-body-md text-ink-dark">
                    {order.deliverySlot
                      ? `${order.deliverySlot.label}: ${order.deliverySlot.startTime}–${order.deliverySlot.endTime} (demo slot)`
                      : "Cushioned 4-city courier (demo)"}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between font-body text-body-md text-ink-muted">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatPKR(order.subtotalRupees)}</span>
                </div>
                <div className="flex justify-between font-body text-body-md text-ink-muted">
                  <span>Delivery fee</span>
                  <span className="tabular-nums">{formatPKR(siteConfig.deliveryFeeRupees)}</span>
                </div>
                <div className="flex justify-between font-headline text-title-lg text-ink-dark pt-2 border-t border-cream-border">
                  <span>Total</span>
                  <span className="font-display text-headline-md text-pail-blue tabular-nums">
                    {formatPKR(getOrderTotal(order.subtotalRupees))}
                  </span>
                </div>
              </div>
            </div>

            {/* Payment Status Card */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              {order.paymentMethod === "cod" ? (
                <div className="bg-card-surface border border-cream-border rounded-xl p-6 sm:p-7 flex flex-col gap-4 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-headline-md text-ink-dark">
                      Payment status
                    </h2>
                    <span className="inline-flex items-center rounded-full bg-honey-gold text-ink-dark px-3.5 py-1 font-label text-label-md">
                      Cash on Delivery
                    </span>
                  </div>
                  <p className="font-headline text-title-lg text-ink-dark">
                    Pay cash on delivery
                  </p>
                  <p className="font-body text-body-md text-ink-muted">
                    Demo total: {formatPKR(getOrderTotal(order.subtotalRupees))}.
                  </p>
                </div>
              ) : (
                <div className="bg-card-surface border-2 border-honey-gold rounded-xl p-6 sm:p-7 flex flex-col gap-4 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-headline-md text-ink-dark">
                      Payment status
                    </h2>
                    <span className="inline-flex items-center rounded-full bg-honey-gold text-ink-dark px-3.5 py-1 font-label text-label-md">
                      Bank transfer / Raast
                    </span>
                  </div>
                  <p className="font-headline text-title-lg text-ink-dark">
                    Demo status: pending payment verification
                  </p>
                  <p className="font-body text-body-md text-ink-muted">
                    TODO: verified bank and Raast details have not been provided. Do not transfer
                    money using placeholder details.
                  </p>
                </div>
              )}

              <div className="bg-honey-tint border border-honey-gold rounded-xl p-6 flex flex-col gap-2">
                <span className="font-label text-label-lg text-ink-dark">Demo notice</span>
                <p className="font-body text-body-md text-ink-dark">
                  Demo only: no real order has been recorded, no delivery is scheduled, and no
                  payment has been taken. Order data remains in this browser session.
                </p>
              </div>
            </div>
          </section>

          {/* WHAT HAPPENS NEXT — 3-STEP TIMELINE */}
          <section className="bg-vanilla-cream border border-cream-border rounded-xl p-6 sm:p-8 lg:p-10 flex flex-col gap-8">
            <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-ink-dark">
              What happens next
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-card-surface border-2 border-pail-blue rounded-lg p-6 flex flex-col gap-3">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-meadow-green text-light-on-fresh">
                  <Check className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-headline text-title-lg text-ink-dark">1. Confirmed</h3>
                <p className="font-body text-body-md text-ink-muted">
                  Your order is logged at our Lahore hub and assigned to the next batch.
                </p>
              </div>

              <div className="bg-card-surface border border-cream-border rounded-lg p-6 flex flex-col gap-3">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-honey-gold text-ink-dark">
                  <Snowflake className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-headline text-title-lg text-ink-dark">2. Packed cold</h3>
                <p className="font-body text-body-md text-ink-muted">
                  Fresh cream and butter are sealed in chilled 2–4°C tubs.
                </p>
              </div>

              <div className="bg-card-surface border border-cream-border rounded-lg p-6 flex flex-col gap-3">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-pail-blue text-light-on-primary">
                  <Bike className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-headline text-title-lg text-ink-dark">3. On its way</h3>
                <p className="font-body text-body-md text-ink-muted">
                  Rider pings you on WhatsApp before reaching your door.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={shareUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-honey-gold text-ink-dark px-8 py-4 font-label text-label-lg hover:scale-[1.02] transition-transform"
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                <span>Share order on WhatsApp</span>
              </a>
              <Link
                href={`/track-order?order=${encodeURIComponent(order.orderNumber)}`}
                className="inline-flex items-center justify-center rounded-full border-2 border-pail-blue bg-card-surface text-ink-dark px-8 py-4 font-label text-label-lg hover:bg-vanilla-cream transition-colors"
              >
                Track this demo order
              </Link>
              <Link
                href="/search"
                className="inline-flex items-center justify-center rounded-full bg-pail-blue text-light-on-primary px-8 py-4 font-label text-label-lg hover:bg-deep-blue transition-colors"
              >
                Continue shopping
              </Link>
            </div>
          </section>
        </>
      )}
    </main>
  );
}
