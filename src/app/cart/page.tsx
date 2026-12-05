"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, MapPin, Trash2 } from "lucide-react";
import { MalaiEmptyBasketSvg } from "@/components/brand/MalaiIllustrations";
import { useStoreUi } from "@/components/layout/StoreUiProvider";
import { PERISHABLE_CONFLICT_MESSAGE } from "@/components/cart/PerishableConflictNotice";
import { siteConfig } from "@/config/site";
import { mockProducts } from "@/data/mock";
import { useCity } from "@/hooks/useCity";
import { getBlockedItems } from "@/lib/delivery";
import { formatPKR } from "@/lib/format";
import { getCartSubtotal, getOrderTotal } from "@/lib/order-totals";
import { useCartStore } from "@/store/cart";

export default function CartPage() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const removePerishableItems = useCartStore((state) => state.removePerishableItems);
  const { city, chooseCity } = useCity();
  const { setCityModalOpen } = useStoreUi();

  const blockedItems = getBlockedItems(items, city);
  const isBlocked = blockedItems.length > 0;
  const subtotal = getCartSubtotal(items);
  const total = getOrderTotal(subtotal);

  return (
    <main
      id="top"
      className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12 py-8 sm:py-10 flex flex-col gap-10 pb-24"
    >
      {/* Banner Header */}
      <div className="relative bg-pail-blue text-light-on-primary rounded-xl px-6 sm:px-10 py-6 flex flex-wrap items-center justify-between gap-4">
        <div
          className="hidden md:block absolute -left-1 top-1/2 -translate-y-1/2 w-4 h-7 bg-canvas-bg rounded-r-full"
          aria-hidden="true"
        />
        <div
          className="hidden md:block absolute -right-1 top-1/2 -translate-y-1/2 w-4 h-7 bg-canvas-bg rounded-l-full"
          aria-hidden="true"
        />
        <div className="flex items-center gap-4 sm:gap-5">
          <span className="font-display text-display-lg-mobile sm:text-display-lg text-honey-gold tabular-nums">
            01
          </span>
          <div>
            <h1 className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-on-primary">
              Your Basket
            </h1>
            <p className="font-body text-body-md text-vanilla-cream">
              {items.length === 0
                ? "Empty basket — add fresh cream, butter, ghee, or honey"
                : isBlocked
                  ? `Action needed for ${city} delivery`
                  : "Ready for cold-chain or 4-city dispatch"}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setCityModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-honey-gold text-ink-dark px-4 py-1.5 font-label text-label-md hover:bg-vanilla-cream transition-colors"
        >
          <MapPin className="size-4" aria-hidden="true" />
          <span>Delivering to: {city}</span>
        </button>
      </div>

      {/* STATE B: EMPTY CART */}
      {items.length === 0 ? (
        <section className="bg-card-surface border border-cream-border rounded-xl p-8 sm:p-12 flex flex-col items-center text-center gap-5 shadow-sm">
          <div
            className="w-40 h-40 sm:w-48 sm:h-48 flex items-center justify-center"
            aria-label="Malai calf with an empty basket"
          >
            <MalaiEmptyBasketSvg />
          </div>
          <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-ink-dark">
            Your basket is feeling light
          </h2>
          <p className="font-body text-body-lg text-ink-muted max-w-md">
            Malai is ready to pack your morning cream, butter, desi ghee, or Sidr honey.
          </p>
          <Link
            href="/search"
            className="inline-flex items-center justify-center rounded-full bg-honey-gold text-ink-dark px-8 py-3.5 font-label text-label-lg hover:scale-[1.02] transition-transform"
          >
            Shop all
          </Link>
        </section>
      ) : (
        <div className="flex flex-col gap-6">
          {/* STATE C NOTICE: BLOCKED CART FOR NON-LAHORE CITY */}
          {isBlocked && (
            <aside
              role="alert"
              className="bg-card-surface border-2 border-error rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              <div className="flex items-start gap-3">
                <AlertCircle className="size-6 text-error shrink-0 mt-0.5" aria-hidden="true" />
                <p className="font-body text-body-md sm:text-body-lg text-ink-dark">
                  {PERISHABLE_CONFLICT_MESSAGE}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={removePerishableItems}
                  className="rounded-full border-2 border-pail-blue bg-card-surface text-ink-dark px-5 py-2.5 font-label text-label-md hover:bg-vanilla-cream transition-colors"
                >
                  Remove perishable items
                </button>
                <button
                  type="button"
                  onClick={() => chooseCity("Lahore")}
                  className="rounded-full bg-honey-gold text-ink-dark px-5 py-2.5 font-label text-label-md hover:bg-vanilla-cream transition-colors"
                >
                  Deliver in Lahore
                </button>
              </div>
            </aside>
          )}

          {/* TWO-COLUMN CART ITEMS + ORDER SUMMARY */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 flex flex-col gap-4">
              {items.map((item) => {
                const product = mockProducts.find((p) => p.id === item.productId);
                const variant = product?.variants.find((v) => v.id === item.variantId);
                const unitPrice = variant?.priceRupees ?? item.unitPriceRupees;
                const isPerishable = item.fulfillmentZone === "lahore_cold_chain";
                const blocked = isBlocked && isPerishable;

                return (
                  <div
                    key={item.variantId}
                    className={`rounded-lg border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5 ${
                      blocked
                        ? "bg-canvas-bg border-cream-border"
                        : "bg-card-surface border-cream-border shadow-sm"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      {product && (
                        <Link
                          href={`/product/${product.slug}`}
                          className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-md overflow-hidden bg-vanilla-cream shrink-0"
                        >
                          <Image
                            src={product.imageSrc}
                            alt={product.imageAlt}
                            fill
                            sizes="96px"
                            className={`object-cover ${blocked ? "opacity-50" : ""}`}
                          />
                        </Link>
                      )}

                      <div className="flex flex-col gap-1">
                        <Link
                          href={product ? `/product/${product.slug}` : "/search"}
                          className={`text-left font-headline text-title-lg hover:text-pail-blue ${
                            blocked ? "text-ink-muted" : "text-ink-dark"
                          }`}
                        >
                          {item.productName}
                        </Link>
                        <p className="font-body text-body-md text-ink-muted">
                          {item.size}
                          {item.optionValue
                            ? ` • ${item.optionValue}`
                            : isPerishable
                              ? " • Chilled tub"
                              : " • Glass jar"}
                        </p>
                        {isPerishable ? (
                          <span className="inline-flex self-start items-center rounded-full border-2 border-honey-gold bg-card-surface text-ink-dark px-3 py-0.5 font-label text-sm sm:text-label-md">
                            Lahore only
                          </span>
                        ) : (
                          <span className="inline-flex self-start items-center rounded-full bg-meadow-green text-light-on-fresh px-3 py-0.5 font-label text-sm sm:text-label-md">
                            Available in 4 cities
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-6 pt-2 sm:pt-0 border-t sm:border-t-0 border-cream-border">
                      <div className="inline-flex items-center rounded-full border border-cream-border bg-vanilla-cream px-2 py-1 gap-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                          aria-label={`Decrease ${item.productName} quantity`}
                          className="w-8 h-8 rounded-full bg-card-surface text-ink-dark font-label text-label-md hover:bg-honey-gold"
                        >
                          -
                        </button>
                        <span
                          className="font-label text-label-md text-ink-dark tabular-nums px-1"
                          aria-live="polite"
                        >
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                          aria-label={`Increase ${item.productName} quantity`}
                          className="w-8 h-8 rounded-full bg-card-surface text-ink-dark font-label text-label-md hover:bg-honey-gold"
                        >
                          +
                        </button>
                      </div>

                      <span
                        className={`font-headline text-title-lg tabular-nums min-w-[96px] text-right ${
                          blocked ? "text-ink-muted" : "text-ink-dark"
                        }`}
                      >
                        {formatPKR(unitPrice * item.quantity)}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeItem(item.variantId)}
                        aria-label={`Remove ${item.productName}`}
                        className="text-ink-muted hover:text-error p-2"
                      >
                        <Trash2 className="size-5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}

              <div className="pt-2">
                <Link
                  href="/search"
                  className="font-label text-label-md text-pail-blue hover:underline underline-offset-4"
                >
                  ← Continue shopping
                </Link>
              </div>
            </div>

            {/* Order Summary Card */}
            <aside className="lg:col-span-4 bg-card-surface border border-cream-border rounded-xl p-6 flex flex-col gap-5 shadow-sm">
              <h2 className="font-display text-headline-md text-ink-dark">Order Summary</h2>
              <div className="flex flex-col gap-3 border-b border-cream-border pb-4">
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-ink-muted">Subtotal</span>
                  <span className="font-label text-label-lg text-ink-dark tabular-nums">
                    {formatPKR(subtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-ink-muted">Delivery fee</span>
                  <span className="font-label text-label-lg text-ink-dark tabular-nums">
                    {formatPKR(siteConfig.deliveryFeeRupees)} flat
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-headline text-title-lg text-ink-dark">Total</span>
                <span className="font-display text-headline-md text-pail-blue tabular-nums">
                  {formatPKR(total)}
                </span>
              </div>
              <button
                type="button"
                disabled={isBlocked}
                onClick={() => router.push("/checkout")}
                className={`w-full rounded-full py-4 font-label text-label-lg transition-transform ${
                  isBlocked
                    ? "bg-vanilla-cream text-ink-muted border border-cream-border cursor-not-allowed"
                    : "bg-honey-gold text-ink-dark hover:scale-[1.01]"
                }`}
              >
                Checkout
              </button>
              <p className="font-body text-body-md text-ink-muted text-center">
                Cash on Delivery or Bank transfer / Raast
              </p>
            </aside>
          </div>
        </div>
      )}
    </main>
  );
}
