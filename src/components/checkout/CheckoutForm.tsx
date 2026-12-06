"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Banknote,
  CheckCircle2,
  Landmark,
  Upload,
} from "lucide-react";
import { supportedCities } from "@/config/cities";
import { siteConfig } from "@/config/site";
import { mockProducts } from "@/data/mock";
import { useCity } from "@/hooks/useCity";
import { getBlockedItems, isColdChainZone } from "@/lib/delivery";
import { formatPKR } from "@/lib/format";
import { getCartSubtotal, getOrderTotal } from "@/lib/order-totals";
import { addressSchema } from "@/lib/validation/address";
import { checkoutSchema } from "@/lib/validation/checkout";
import { useCartStore } from "@/store/cart";
import type { DeliverySlot, PaymentMethod } from "@/types/order";

type Values = {
  customerName: string;
  phone: string;
  email: string;
  areaOrSector: string;
  street: string;
  houseNumber: string;
  landmark: string;
  notes: string;
};

const initialValues: Values = {
  customerName: "",
  phone: "",
  email: "",
  areaOrSector: "",
  street: "",
  houseNumber: "",
  landmark: "",
  notes: "",
};

function makeMockSlots(): DeliverySlot[] {
  const nowInLahore = new Date(
    new Date().toLocaleString("en-US", { timeZone: "Asia/Karachi" }),
  );
  return Array.from({ length: 2 }, (_, day) => {
    const date = new Date(nowInLahore);
    date.setDate(date.getDate() + day);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    return [
      {
        id: `${key}-morning`,
        label: "Morning" as const,
        startTime: "7:00 AM",
        endTime: "10:00 AM",
        cutOffAt: `${key}T06:00:00+05:00`,
        capacity: 24,
        reserved: 0,
      },
      {
        id: `${key}-evening`,
        label: "Evening" as const,
        startTime: "5:00 PM",
        endTime: "8:00 PM",
        cutOffAt: `${key}T14:00:00+05:00`,
        capacity: 24,
        reserved: 0,
      },
    ];
  }).flat();
}

export default function CheckoutForm() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const removePerishableItems = useCartStore((state) => state.removePerishableItems);
  const clearCart = useCartStore((state) => state.clear);
  const { city, chooseCity } = useCity();

  const [values, setValues] = useState<Values>(initialValues);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [slotId, setSlotId] = useState("");
  const [receiptName, setReceiptName] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [slots, setSlots] = useState<DeliverySlot[]>([]);
  const [now, setNow] = useState(0);

  const hasPerishables = items.some((item) => isColdChainZone(item.fulfillmentZone));
  const blockedItems = getBlockedItems(items, city);
  const isBlocked = blockedItems.length > 0;
  const prices = new Map(
    mockProducts.flatMap((product) =>
      product.variants.map((variant) => [variant.id, variant.priceRupees] as const),
    ),
  );
  const subtotal = getCartSubtotal(items);
  const total = getOrderTotal(subtotal);

  const update = (key: keyof Values, value: string) =>
    setValues((current) => ({ ...current, [key]: value }));

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const nextSlots = makeMockSlots();
      const currentTime = Date.now();
      setSlots(nextSlots);
      setNow(currentTime);
      const firstAvailable = nextSlots.find(
        (s) => currentTime < new Date(s.cutOffAt).getTime() && s.reserved < s.capacity,
      );
      if (firstAvailable) setSlotId((prev) => prev || firstAvailable.id);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  if (items.length === 0) {
    return (
      <main id="top" className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12 py-16">
        <div className="bg-card-surface border border-cream-border rounded-xl p-10 text-center max-w-xl mx-auto flex flex-col items-center gap-5 shadow-sm">
          <h1 className="font-display text-headline-lg text-ink-dark">
            Your basket is empty
          </h1>
          <p className="font-body text-body-md text-ink-muted">
            Add fresh dairy or pantry jars before checking out.
          </p>
          <Link
            href="/search"
            className="rounded-full bg-honey-gold text-ink-dark px-8 py-3.5 font-label text-label-lg"
          >
            Shop all
          </Link>
        </div>
      </main>
    );
  }

  function selectCity(nextCity: string) {
    chooseCity(nextCity);
    setSlotId("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError("");

    const addressPayload = {
      city,
      areaOrSector: values.areaOrSector,
      street: values.street,
      houseNumber: values.houseNumber,
      landmark: values.landmark || undefined,
      notes: values.notes || undefined,
      phone: values.phone,
    };

    const addressResult = addressSchema.safeParse(addressPayload);
    const result = checkoutSchema.safeParse({
      customerName: values.customerName,
      address: addressPayload,
      paymentMethod,
      deliverySlotId: slotId || undefined,
    });

    const nextErrors: Record<string, string> = {};
    if (!result.success) {
      for (const issue of result.error.issues) {
        nextErrors[issue.path.join(".")] = issue.message;
      }
    }
    if (!addressResult.success) {
      for (const issue of addressResult.error.issues) {
        nextErrors[issue.path.join(".")] = issue.message;
      }
    }
    if (isBlocked) {
      setSubmitError(
        "Fresh Cream and Butter require cold-chain delivery and are currently available only in Lahore. Remove perishable items to ship Desi Ghee and Honey nationwide, or select Lahore as your delivery city.",
      );
    }
    if (hasPerishables && !slotId) {
      nextErrors.deliverySlotId = "Choose a delivery slot for your chilled items.";
    }
    const chosenSlot = slots.find((slot) => slot.id === slotId);
    if (
      hasPerishables &&
      chosenSlot &&
      (now >= new Date(chosenSlot.cutOffAt).getTime() ||
        chosenSlot.reserved >= chosenSlot.capacity)
    ) {
      nextErrors.deliverySlotId =
        "That delivery slot is no longer available. Please choose another.";
    }
    if ([...items].some((item) => !prices.has(item.variantId))) {
      setSubmitError(
        "A cart item is no longer available in the mock catalogue. Please review your cart.",
      );
    }

    setErrors(nextErrors);
    if (
      Object.keys(nextErrors).length ||
      isBlocked ||
      [...items].some((item) => !prices.has(item.variantId))
    ) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setSubmitting(true);
    void fetch("/api/orders", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        customerName: values.customerName,
        address: addressPayload,
        paymentMethod,
        deliverySlotId: hasPerishables ? slotId : undefined,
        idempotencyKey: crypto.randomUUID(),
        cart: items.map((item) => ({
          productId: item.productId,
          size: item.size,
          optionValue: item.optionValue,
          quantity: item.quantity,
        })),
      }),
    })
      .then(async (response) => {
        const result = (await response.json()) as { error?: string; orderId?: string; orderNumber?: string };
        if (!response.ok || !result.orderId || !result.orderNumber) {
          throw new Error(result.error ?? "Unable to place the order.");
        }
        clearCart();
        router.push(`/checkout/success/${result.orderId}?order=${encodeURIComponent(result.orderNumber)}`);
      })
      .catch((error: unknown) => {
        setSubmitting(false);
        setSubmitError(error instanceof Error ? error.message : "Unable to place the order.");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
  }

  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <main
      id="top"
      className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12 py-8 sm:py-10 pb-28 lg:pb-10"
    >
      {/* MOBILE COLLAPSIBLE SUMMARY */}
      <details className="lg:hidden mb-6 bg-card-surface border border-cream-border rounded-xl p-5 shadow-sm">
        <summary className="flex items-center justify-between gap-3 cursor-pointer list-none">
          <span className="font-headline text-title-md text-ink-dark">
            Order Summary ({cartCount})
          </span>
          <span className="font-display text-title-lg text-pail-blue tabular-nums shrink-0">
            {formatPKR(total)}
          </span>
        </summary>
        <div className="pt-4 mt-4 border-t border-cream-border flex flex-col gap-3">
          {items.map((item) => (
            <div
              key={item.variantId}
              className="flex justify-between font-body text-body-md text-ink-dark"
            >
              <span>
                {item.productName} ({item.size}
                {item.optionValue ? ` ${item.optionValue}` : ""}) × {item.quantity}
              </span>
              <span className="tabular-nums">
                {formatPKR((prices.get(item.variantId) ?? 0) * item.quantity)}
              </span>
            </div>
          ))}
          <div className="flex justify-between font-body text-body-md text-ink-muted pt-2 border-t border-cream-border">
            <span>Subtotal</span>
            <span className="tabular-nums">{formatPKR(subtotal)}</span>
          </div>
          <div className="flex justify-between font-body text-body-md text-ink-muted">
            <span>Delivery fee</span>
            <span className="tabular-nums">{formatPKR(siteConfig.deliveryFeeRupees)}</span>
          </div>
        </div>
      </details>

      <form
        id="checkout-form"
        onSubmit={handleSubmit}
        noValidate
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
      >
        {/* LEFT: NUMBERED BLOB FORM SECTIONS */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          {submitError && (
            <div
              role="alert"
              aria-live="assertive"
              className="rounded-xl border-2 border-error bg-card-surface p-4 text-body-md text-error flex items-start gap-3"
            >
              <AlertCircle className="size-5 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{submitError}</span>
            </div>
          )}

          {/* 01 CONTACT */}
          <section className="bg-card-surface border border-cream-border rounded-xl p-6 sm:p-7 flex flex-col gap-6 shadow-sm">
            <div className="relative bg-pail-blue text-light-on-primary rounded-lg px-6 py-4 flex items-center gap-4">
              <div
                className="hidden md:block absolute -left-1 top-1/2 -translate-y-1/2 w-3 h-5 bg-card-surface rounded-r-full"
                aria-hidden="true"
              />
              <div
                className="hidden md:block absolute -right-1 top-1/2 -translate-y-1/2 w-3 h-5 bg-card-surface rounded-l-full"
                aria-hidden="true"
              />
              <span className="font-display text-headline-lg text-honey-gold tabular-nums">
                01
              </span>
              <h1 className="font-display text-headline-md text-light-on-primary">Contact</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Full Name */}
              <div className="md:col-span-2 flex flex-col gap-1.5">
                <label htmlFor="customerName" className="font-label text-label-md text-ink-dark">
                  Full name *
                </label>
                <input
                  id="customerName"
                  name="customerName"
                  type="text"
                  autoComplete="name"
                  required
                  value={values.customerName}
                  onChange={(e) => update("customerName", e.target.value)}
                  aria-invalid={Boolean(errors.customerName)}
                  placeholder="e.g., Ayesha Tariq"
                  className={`w-full rounded-md bg-card-surface text-ink-dark px-4 py-3 font-body text-body-md focus:outline-none focus:ring-2 focus:ring-pail-blue ${
                    errors.customerName ? "border-2 border-error" : "border border-cream-border"
                  }`}
                />
                {errors.customerName && (
                  <p className="flex items-center gap-1.5 font-body text-body-md text-error">
                    <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                    <span>{errors.customerName}</span>
                  </p>
                )}
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="phone" className="font-label text-label-md text-ink-dark">
                  Phone number *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={values.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  aria-invalid={Boolean(errors["address.phone"])}
                  placeholder="+92 3XX XXXXXXX"
                  className={`w-full rounded-md bg-card-surface text-ink-dark px-4 py-3 font-body text-body-md tabular-nums focus:outline-none focus:ring-2 focus:ring-pail-blue ${
                    errors["address.phone"] ? "border-2 border-error" : "border border-cream-border"
                  }`}
                />
                <p
                  className={`font-body text-body-md ${
                    errors["address.phone"] ? "text-error" : "text-ink-muted"
                  }`}
                >
                  {errors["address.phone"] ??
                    "Format: +92 3XX XXXXXXX (used for rider updates)"}
                </p>
              </div>

              {/* Optional Email */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="font-label text-label-md text-ink-dark">
                  Email (optional)
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="ayesha@example.com"
                  className="w-full rounded-md border border-cream-border bg-card-surface text-ink-dark px-4 py-3 font-body text-body-md focus:outline-none focus:ring-2 focus:ring-pail-blue"
                />
              </div>
            </div>
          </section>

          {/* 02 DELIVERY ADDRESS */}
          <section className="bg-card-surface border border-cream-border rounded-xl p-6 sm:p-7 flex flex-col gap-6 shadow-sm">
            <div className="relative bg-pail-blue text-light-on-primary rounded-lg px-6 py-4 flex items-center gap-4">
              <div
                className="hidden md:block absolute -left-1 top-1/2 -translate-y-1/2 w-3 h-5 bg-card-surface rounded-r-full"
                aria-hidden="true"
              />
              <div
                className="hidden md:block absolute -right-1 top-1/2 -translate-y-1/2 w-3 h-5 bg-card-surface rounded-l-full"
                aria-hidden="true"
              />
              <span className="font-display text-headline-lg text-honey-gold tabular-nums">
                02
              </span>
              <h2 className="font-display text-headline-md text-light-on-primary">
                Delivery address
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="checkout-city" className="font-label text-label-md text-ink-dark">
                  City *
                </label>
                <select
                  id="checkout-city"
                  name="city"
                  value={city}
                  onChange={(e) => selectCity(e.target.value)}
                  className="w-full rounded-md border border-cream-border bg-card-surface text-ink-dark px-4 py-3 font-body text-body-md focus:outline-none focus:ring-2 focus:ring-pail-blue"
                >
                  {supportedCities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="areaOrSector" className="font-label text-label-md text-ink-dark">
                  Area / Sector / Phase *
                </label>
                <input
                  id="areaOrSector"
                  name="areaOrSector"
                  type="text"
                  required
                  value={values.areaOrSector}
                  onChange={(e) => update("areaOrSector", e.target.value)}
                  aria-invalid={Boolean(errors["address.areaOrSector"])}
                  placeholder="e.g., DHA Phase 5, Model Town"
                  className={`w-full rounded-md bg-card-surface text-ink-dark px-4 py-3 font-body text-body-md focus:outline-none focus:ring-2 focus:ring-pail-blue ${
                    errors["address.areaOrSector"]
                      ? "border-2 border-error"
                      : "border border-cream-border"
                  }`}
                />
                {errors["address.areaOrSector"] && (
                  <p className="text-sm text-error">{errors["address.areaOrSector"]}</p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="street" className="font-label text-label-md text-ink-dark">
                  Street *
                </label>
                <input
                  id="street"
                  name="street"
                  type="text"
                  required
                  value={values.street}
                  onChange={(e) => update("street", e.target.value)}
                  aria-invalid={Boolean(errors["address.street"])}
                  placeholder="Main Boulevard, Lane 4"
                  className={`w-full rounded-md bg-card-surface text-ink-dark px-4 py-3 font-body text-body-md focus:outline-none focus:ring-2 focus:ring-pail-blue ${
                    errors["address.street"]
                      ? "border-2 border-error"
                      : "border border-cream-border"
                  }`}
                />
                {errors["address.street"] && (
                  <p className="text-sm text-error">{errors["address.street"]}</p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="houseNumber" className="font-label text-label-md text-ink-dark">
                  House number *
                </label>
                <input
                  id="houseNumber"
                  name="houseNumber"
                  type="text"
                  required
                  value={values.houseNumber}
                  onChange={(e) => update("houseNumber", e.target.value)}
                  aria-invalid={Boolean(errors["address.houseNumber"])}
                  placeholder="House 24-B"
                  className={`w-full rounded-md bg-card-surface text-ink-dark px-4 py-3 font-body text-body-md focus:outline-none focus:ring-2 focus:ring-pail-blue ${
                    errors["address.houseNumber"]
                      ? "border-2 border-error"
                      : "border border-cream-border"
                  }`}
                />
                {errors["address.houseNumber"] && (
                  <p className="text-sm text-error">{errors["address.houseNumber"]}</p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="landmark" className="font-label text-label-md text-ink-dark">
                  Landmark
                </label>
                <input
                  id="landmark"
                  name="landmark"
                  type="text"
                  value={values.landmark}
                  onChange={(e) => update("landmark", e.target.value)}
                  placeholder="Near Liberty Market roundabout"
                  className="w-full rounded-md border border-cream-border bg-card-surface text-ink-dark px-4 py-3 font-body text-body-md focus:outline-none focus:ring-2 focus:ring-pail-blue"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="notes" className="font-label text-label-md text-ink-dark">
                  Delivery notes
                </label>
                <input
                  id="notes"
                  name="notes"
                  type="text"
                  value={values.notes}
                  onChange={(e) => update("notes", e.target.value)}
                  placeholder="Ring the bell once, leave with guard"
                  className="w-full rounded-md border border-cream-border bg-card-surface text-ink-dark px-4 py-3 font-body text-body-md focus:outline-none focus:ring-2 focus:ring-pail-blue"
                />
              </div>
            </div>

            {isBlocked && (
              <div
                role="alert"
                className="bg-vanilla-cream border-2 border-error rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="size-5 text-error shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-label text-label-md text-ink-dark">
                      Fresh Cream &amp; Butter are Lahore only
                    </p>
                    <p className="font-body text-body-md text-ink-dark">
                      Since you selected {city}, remove perishable items to ship Desi Ghee &amp;
                      Honey, or switch back to Lahore.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={removePerishableItems}
                    className="rounded-full border-2 border-pail-blue bg-card-surface text-ink-dark px-4 py-2 font-label text-label-md hover:bg-honey-gold"
                  >
                    Remove perishables
                  </button>
                  <Link
                    href="/cart"
                    className="rounded-full bg-pail-blue text-light-on-primary px-4 py-2 font-label text-label-md"
                  >
                    Edit Cart
                  </Link>
                </div>
              </div>
            )}
          </section>

          {/* 03 DELIVERY SLOT (Shown if cart has cream or butter) */}
          {hasPerishables && (
            <section className="bg-card-surface border border-cream-border rounded-xl p-6 sm:p-7 flex flex-col gap-6 shadow-sm">
              <div className="relative bg-pail-blue text-light-on-primary rounded-lg px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                <div
                  className="hidden md:block absolute -left-1 top-1/2 -translate-y-1/2 w-3 h-5 bg-card-surface rounded-r-full"
                  aria-hidden="true"
                />
                <div
                  className="hidden md:block absolute -right-1 top-1/2 -translate-y-1/2 w-3 h-5 bg-card-surface rounded-l-full"
                  aria-hidden="true"
                />
                <div className="flex items-center gap-4">
                  <span className="font-display text-headline-lg text-honey-gold tabular-nums">
                    03
                  </span>
                  <h2 className="font-display text-headline-md text-light-on-primary">
                    Delivery slot
                  </h2>
                </div>
                <span className="inline-flex items-center rounded-full bg-meadow-green text-light-on-fresh px-3.5 py-1 font-label text-label-md">
                  Chilled Cream &amp; Butter
                </span>
              </div>

              <p className="font-body text-sm text-ink-muted">
                Mock availability only; timings and cut-offs need confirmation.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {slots.map((slot) => {
                  const unavailable =
                    now >= new Date(slot.cutOffAt).getTime() || slot.reserved >= slot.capacity;
                  const selected = slotId === slot.id;
                  const dayLabel = new Intl.DateTimeFormat("en-PK", {
                    weekday: "short",
                    day: "numeric",
                    month: "short",
                    timeZone: "Asia/Karachi",
                  }).format(new Date(`${slot.id.slice(0, 10)}T12:00:00+05:00`));

                  return (
                    <button
                      key={slot.id}
                      type="button"
                      disabled={unavailable}
                      onClick={() => setSlotId(slot.id)}
                      aria-pressed={selected}
                      className={`text-left rounded-lg p-5 flex flex-col gap-2 transition-colors ${
                        unavailable
                          ? "border border-cream-border bg-canvas-bg cursor-not-allowed opacity-70"
                          : selected
                            ? "border-2 border-pail-blue bg-vanilla-cream"
                            : "border border-cream-border bg-card-surface hover:border-pail-blue"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-headline text-title-lg ${
                            unavailable ? "text-ink-muted" : "text-ink-dark"
                          }`}
                        >
                          {slot.label} · {dayLabel}
                        </span>
                        {unavailable ? (
                          <span className="rounded-full bg-card-surface border border-cream-border px-3 py-0.5 font-label text-sm text-ink-muted">
                            Closed
                          </span>
                        ) : selected ? (
                          <CheckCircle2 className="size-5 text-pail-blue" aria-hidden="true" />
                        ) : null}
                      </div>
                      <p
                        className={`font-label text-label-lg tabular-nums ${
                          unavailable ? "text-ink-muted" : "text-pail-blue"
                        }`}
                      >
                        {slot.startTime}–{slot.endTime}
                      </p>
                      <p className="font-body text-body-md text-ink-muted">
                        {unavailable
                          ? "Cut-off passed or slot unavailable"
                          : "Demo chilled delivery slot"}
                      </p>
                    </button>
                  );
                })}
              </div>
              {errors.deliverySlotId && (
                <p role="alert" className="text-sm text-error">
                  {errors.deliverySlotId}
                </p>
              )}
            </section>
          )}

          {/* 04 PAYMENT */}
          <section className="bg-card-surface border border-cream-border rounded-xl p-6 sm:p-7 flex flex-col gap-6 shadow-sm">
            <div className="relative bg-pail-blue text-light-on-primary rounded-lg px-6 py-4 flex items-center gap-4">
              <div
                className="hidden md:block absolute -left-1 top-1/2 -translate-y-1/2 w-3 h-5 bg-card-surface rounded-r-full"
                aria-hidden="true"
              />
              <div
                className="hidden md:block absolute -right-1 top-1/2 -translate-y-1/2 w-3 h-5 bg-card-surface rounded-l-full"
                aria-hidden="true"
              />
              <span className="font-display text-headline-lg text-honey-gold tabular-nums">
                {hasPerishables ? "04" : "03"}
              </span>
              <h2 className="font-display text-headline-md text-light-on-primary">Payment</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setPaymentMethod("cod")}
                aria-pressed={paymentMethod === "cod"}
                className={`text-left rounded-lg p-5 flex flex-col gap-2 transition-colors ${
                  paymentMethod === "cod"
                    ? "border-2 border-pail-blue bg-vanilla-cream"
                    : "border border-cream-border bg-card-surface hover:border-pail-blue"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-headline text-title-lg text-ink-dark">
                    Cash on Delivery
                  </span>
                  <Banknote
                    className={`size-5 ${
                      paymentMethod === "cod" ? "text-pail-blue" : "text-ink-muted"
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <p className="font-body text-body-md text-ink-muted">
                  Pay the rider in cash when your order arrives.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("bank_transfer")}
                aria-pressed={paymentMethod === "bank_transfer"}
                className={`text-left rounded-lg p-5 flex flex-col gap-2 transition-colors ${
                  paymentMethod === "bank_transfer"
                    ? "border-2 border-pail-blue bg-vanilla-cream"
                    : "border border-cream-border bg-card-surface hover:border-pail-blue"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-headline text-title-lg text-ink-dark">
                    Bank transfer / Raast
                  </span>
                  <Landmark
                    className={`size-5 ${
                      paymentMethod === "bank_transfer" ? "text-pail-blue" : "text-ink-muted"
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <p className="font-body text-body-md text-ink-muted">
                  Instant IBAN or Raast ID transfer.
                </p>
              </button>
            </div>

            {paymentMethod === "bank_transfer" && (
              <div className="bg-honey-tint border border-honey-gold rounded-lg p-5 flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-lg text-ink-dark">
                    Bank transfer / Raast details — TODO
                  </span>
                  <p className="font-body text-body-md text-ink-dark">
                    Bank, account title, IBAN, and Raast ID have not been provided. Do not transfer
                    payment until verified details are published. Bank transfer orders remain
                    pending until manually verified.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-2 rounded-full bg-card-surface border-2 border-pail-blue text-ink-dark px-5 py-2.5 font-label text-label-md cursor-pointer hover:bg-vanilla-cream">
                    <Upload className="size-4" aria-hidden="true" />
                    <span>{receiptName ? receiptName : "Upload receipt (optional)"}</span>
                    <input
                      type="file"
                      accept="image/*,application/pdf"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setReceiptName(file.name);
                      }}
                    />
                  </label>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* RIGHT: STICKY ORDER SUMMARY */}
        <aside className="hidden lg:flex lg:col-span-4 lg:sticky lg:top-28 bg-card-surface border border-cream-border rounded-xl p-7 flex-col gap-5 shadow-sm">
          <h2 className="font-display text-headline-md text-ink-dark">Order Summary</h2>

          <div className="flex flex-col gap-3 border-b border-cream-border pb-4">
            {items.map((item) => (
              <div key={item.variantId} className="flex items-center justify-between gap-2">
                <span className="font-body text-body-md text-ink-dark">
                  {item.productName} ({item.size}
                  {item.optionValue ? ` ${item.optionValue}` : ""}) × {item.quantity}
                </span>
                <span className="font-label text-label-md text-ink-dark tabular-nums shrink-0">
                  {formatPKR((prices.get(item.variantId) ?? 0) * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2.5 border-b border-cream-border pb-4">
            <div className="flex justify-between">
              <span className="font-body text-body-md text-ink-muted">Subtotal</span>
              <span className="font-label text-label-lg text-ink-dark tabular-nums">
                {formatPKR(subtotal)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="font-body text-body-md text-ink-muted">Delivery fee</span>
              <span className="font-label text-label-lg text-ink-dark tabular-nums">
                {formatPKR(siteConfig.deliveryFeeRupees)}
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
            type="submit"
            disabled={submitting || isBlocked}
            className={`w-full rounded-full py-4 font-label text-label-lg transition-transform ${
              submitting || isBlocked
                ? "bg-vanilla-cream text-ink-muted border border-cream-border cursor-not-allowed"
                : "bg-honey-gold text-ink-dark hover:scale-[1.01]"
            }`}
          >
            {submitting ? "Preparing demo order…" : "Place Order"}
          </button>

          <p className="font-body text-sm text-ink-muted text-center">
            Demo only — no real order or payment is created.
          </p>
        </aside>

        {/* MOBILE STICKY PLACE ORDER BAR */}
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-card-surface border-t border-cream-border px-4 py-3 flex items-center justify-between gap-4 shadow-md">
          <div className="flex flex-col">
            <span className="font-body text-sm text-ink-muted">Total</span>
            <span className="font-headline text-title-lg text-pail-blue tabular-nums">
              {formatPKR(total)}
            </span>
          </div>
          <button
            type="submit"
            disabled={submitting || isBlocked}
            className={`rounded-full px-7 py-3 font-label text-label-lg ${
              submitting || isBlocked
                ? "bg-vanilla-cream text-ink-muted border border-cream-border cursor-not-allowed"
                : "bg-honey-gold text-ink-dark"
            }`}
          >
            {submitting ? "Preparing…" : "Place Order"}
          </button>
        </div>
      </form>

      <p className="sr-only" aria-live="polite">
        {Object.keys(errors).length
          ? `Please correct ${Object.keys(errors).length} checkout fields.`
          : ""}
      </p>
    </main>
  );
}
