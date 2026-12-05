"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, X } from "lucide-react";
import { useStoreUi } from "@/components/layout/StoreUiProvider";
import { MalaiEmptyBasketSvg } from "@/components/brand/MalaiIllustrations";
import { mockProducts } from "@/data/mock";
import { siteConfig } from "@/config/site";
import { useCity } from "@/hooks/useCity";
import { getBlockedItems } from "@/lib/delivery";
import { formatPKR } from "@/lib/format";
import { getCartSubtotal, getOrderTotal } from "@/lib/order-totals";
import { useCartStore } from "@/store/cart";

export default function CartDrawer() {
  const router = useRouter();
  const { isCartDrawerOpen, setCartDrawerOpen } = useStoreUi();
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const removePerishableItems = useCartStore((state) => state.removePerishableItems);
  const { city, chooseCity } = useCity();

  if (!isCartDrawerOpen) return null;

  const blockedItems = getBlockedItems(items, city);
  const isBlocked = blockedItems.length > 0;
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = getCartSubtotal(items);
  const total = getOrderTotal(subtotal);

  return (
    <div
      className="fixed inset-0 z-50 bg-ink-dark/60 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Quick Cart Drawer"
      onClick={(e) => {
        if (e.target === e.currentTarget) setCartDrawerOpen(false);
      }}
    >
      <div className="w-full max-w-[440px] bg-card-surface h-full border-l-2 border-pail-blue p-6 flex flex-col justify-between gap-4 shadow-2xl overflow-y-auto">
        <div className="flex flex-col gap-4">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-cream-border pb-3">
            <div>
              <h2 className="font-headline text-title-lg text-ink-dark">
                Your Basket ({cartCount})
              </h2>
              <p className="font-body text-sm text-ink-muted">Delivering to: {city}</p>
            </div>
            <button
              type="button"
              onClick={() => setCartDrawerOpen(false)}
              aria-label="Close drawer"
              className="w-10 h-10 rounded-full bg-vanilla-cream text-ink-dark inline-flex items-center justify-center hover:bg-honey-gold transition-colors"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          {/* Blocked City Notice */}
          {isBlocked && (
            <div
              role="alert"
              className="bg-vanilla-cream border-2 border-error rounded-lg p-3.5 flex flex-col gap-2.5"
            >
              <div className="flex items-start gap-2">
                <AlertCircle
                  className="size-5 text-error shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="font-body text-sm text-ink-dark">
                  Fresh Cream and Butter require cold-chain delivery and are currently available
                  only in Lahore. Remove perishable items to ship Desi Ghee and Honey nationwide, or
                  select Lahore as your delivery city.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={removePerishableItems}
                  className="rounded-full border border-pail-blue bg-card-surface text-ink-dark px-3 py-1.5 font-label text-sm hover:bg-vanilla-cream"
                >
                  Remove perishable items
                </button>
                <button
                  type="button"
                  onClick={() => chooseCity("Lahore")}
                  className="rounded-full bg-honey-gold text-ink-dark px-3 py-1.5 font-label text-sm"
                >
                  Deliver in Lahore
                </button>
              </div>
            </div>
          )}

          {/* Items or Empty */}
          {items.length === 0 ? (
            <div className="py-10 flex flex-col items-center text-center gap-4">
              <div className="w-36 h-36">
                <MalaiEmptyBasketSvg />
              </div>
              <h3 className="font-display text-headline-md text-ink-dark">
                Your basket is feeling light
              </h3>
              <p className="font-body text-body-md text-ink-muted">
                Malai is ready to pack your morning cream, butter, desi ghee, or Sidr honey.
              </p>
              <Link
                href="/search"
                onClick={() => setCartDrawerOpen(false)}
                className="rounded-full bg-honey-gold text-ink-dark px-7 py-3 font-label text-label-lg"
              >
                Shop all
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {items.map((item) => {
                const product = mockProducts.find((p) => p.id === item.productId);
                const variant = product?.variants.find((v) => v.id === item.variantId);
                const unitPrice = variant?.priceRupees ?? item.unitPriceRupees;
                const isPerishable = item.fulfillmentZone === "lahore_cold_chain";
                const blockedItem = isBlocked && isPerishable;

                return (
                  <div
                    key={item.variantId}
                    className={`rounded-lg border p-3 flex items-center justify-between gap-3 ${
                      blockedItem
                        ? "bg-canvas-bg border-cream-border opacity-60"
                        : "bg-card-surface border-cream-border"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {product && (
                        <div className="relative w-14 h-14 rounded-md overflow-hidden bg-vanilla-cream shrink-0">
                          <Image
                            src={product.imageSrc}
                            alt={product.imageAlt}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="font-label text-label-md text-ink-dark truncate">
                          {item.productName} • {item.size}
                        </p>
                        <p className="font-body text-sm text-ink-muted tabular-nums">
                          {item.optionValue ? `${item.optionValue} • ` : ""}
                          {formatPKR(unitPrice)}
                        </p>
                        {isPerishable && (
                          <span className="inline-block text-sm font-label text-ink-dark bg-vanilla-cream border border-honey-gold rounded-full px-2.5 py-0.5 mt-0.5">
                            Lahore only
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                      <div className="inline-flex items-center rounded-full bg-vanilla-cream border border-cream-border px-1.5 py-0.5 gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                          aria-label={`Decrease ${item.productName} quantity`}
                          className="w-7 h-7 rounded-full bg-card-surface text-ink-dark font-label text-sm hover:bg-honey-gold"
                        >
                          -
                        </button>
                        <span className="font-label text-sm text-ink-dark tabular-nums px-1">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                          aria-label={`Increase ${item.productName} quantity`}
                          className="w-7 h-7 rounded-full bg-card-surface text-ink-dark font-label text-sm hover:bg-honey-gold"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.variantId)}
                        className="font-label text-sm text-ink-muted hover:text-error"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Totals & Checkout */}
        {items.length > 0 && (
          <div className="border-t border-cream-border pt-4 flex flex-col gap-3">
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between font-body text-body-md text-ink-muted">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatPKR(subtotal)}</span>
              </div>
              <div className="flex justify-between font-body text-body-md text-ink-muted">
                <span>Delivery</span>
                <span className="tabular-nums">
                  {formatPKR(siteConfig.deliveryFeeRupees)} flat
                </span>
              </div>
              <div className="flex justify-between font-headline text-title-lg text-ink-dark pt-1">
                <span>Total</span>
                <span className="tabular-nums">{formatPKR(total)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href="/cart"
                onClick={() => setCartDrawerOpen(false)}
                className="inline-flex items-center justify-center rounded-full border-2 border-pail-blue bg-card-surface text-ink-dark py-3 font-label text-label-md hover:bg-vanilla-cream transition-colors"
              >
                View Basket
              </Link>
              <button
                type="button"
                disabled={isBlocked}
                onClick={() => {
                  setCartDrawerOpen(false);
                  router.push("/checkout");
                }}
                className={`rounded-full py-3 font-label text-label-lg transition-transform ${
                  isBlocked
                    ? "bg-vanilla-cream text-ink-muted border border-cream-border cursor-not-allowed"
                    : "bg-honey-gold text-ink-dark hover:scale-[1.01]"
                }`}
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
