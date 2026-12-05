"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { supportedCities } from "@/config/cities";
import { mockProducts } from "@/data/mock";
import { getBlockedItems, isColdChainZone } from "@/lib/delivery";
import { formatPKR } from "@/lib/format";
import { getCartSubtotal, getOrderTotal } from "@/lib/order-totals";
import { siteConfig } from "@/config/site";
import { addressSchema } from "@/lib/validation/address";
import { checkoutSchema } from "@/lib/validation/checkout";
import { useCartStore } from "@/store/cart";
import { useCity } from "@/hooks/useCity";
import type { Order, PaymentMethod, DeliverySlot } from "@/types/order";
import { saveDemoOrder } from "@/lib/demo-orders";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";

type Values = {
  customerName: string;
  phone: string;
  areaOrSector: string;
  street: string;
  houseNumber: string;
  landmark: string;
  notes: string;
};

const initialValues: Values = { customerName: "", phone: "", areaOrSector: "", street: "", houseNumber: "", landmark: "", notes: "" };

function makeMockSlots(): DeliverySlot[] {
  const nowInLahore = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Karachi" }));
  return Array.from({ length: 3 }, (_, day) => {
    const date = new Date(nowInLahore);
    date.setDate(date.getDate() + day);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    return ([
      { id: `${key}-morning`, label: "Morning" as const, startTime: "7:00 AM", endTime: "10:00 AM", cutOffAt: `${key}T06:00:00+05:00`, capacity: 24, reserved: 0 },
      { id: `${key}-evening`, label: "Evening" as const, startTime: "5:00 PM", endTime: "8:00 PM", cutOffAt: `${key}T14:00:00+05:00`, capacity: 24, reserved: 0 },
    ] satisfies DeliverySlot[]).map((slot) => ({ ...slot, id: slot.id }));
  }).flat();
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return <section className="rounded-2xl border border-border bg-surface p-5 shadow-soft sm:p-7"><h2 className="font-display text-2xl font-semibold text-pail-blue">{title}</h2><div className="mt-5">{children}</div></section>;
}

function Field({ name, label, value, onChange, error, required = false, type = "text", ...props }: { name: string; label: string; value: string; onChange: (value: string) => void; error?: string; required?: boolean; type?: string; placeholder?: string; autoComplete?: string }) {
  return <div className="space-y-1.5"><label htmlFor={name} className="text-sm font-semibold text-ink">{label}{required && <span aria-hidden="true"> *</span>}</label><Input id={name} name={name} type={type} value={value} onChange={(event) => onChange(event.target.value)} aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined} required={required} {...props} />{error && <p id={`${name}-error`} className="text-sm text-danger">{error}</p>}</div>;
}

export default function CheckoutForm() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);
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
  const prices = new Map(mockProducts.flatMap((product) => product.variants.map((variant) => [variant.id, variant.priceRupees] as const)));
  const subtotal = getCartSubtotal(items);
  const update = (key: keyof Values, value: string) => setValues((current) => ({ ...current, [key]: value }));

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSlots(makeMockSlots());
      setNow(Date.now());
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  function selectCity(nextCity: string) {
    chooseCity(nextCity);
    setSlotId("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError("");
    const addressResult = addressSchema.safeParse({ city, areaOrSector: values.areaOrSector, street: values.street, houseNumber: values.houseNumber, landmark: values.landmark || undefined, notes: values.notes || undefined, phone: values.phone });
    const result = checkoutSchema.safeParse({ customerName: values.customerName, address: { city, areaOrSector: values.areaOrSector, street: values.street, houseNumber: values.houseNumber, landmark: values.landmark || undefined, notes: values.notes || undefined, phone: values.phone }, paymentMethod, deliverySlotId: slotId || undefined });
    const nextErrors: Record<string, string> = {};
    if (!result.success) for (const issue of result.error.issues) nextErrors[issue.path.join(".")] = issue.message;
    if (!addressResult.success) for (const issue of addressResult.error.issues) nextErrors[issue.path.join(".")] = issue.message;
    if (items.length === 0) setSubmitError("Your cart is empty. Add something before placing an order.");
    if (blockedItems.length) setSubmitError("Fresh Cream and Butter require cold-chain delivery and are currently available only in Lahore. Remove perishable items to ship Desi Ghee and Honey nationwide, or select Lahore as your delivery city.");
    if (hasPerishables && !slotId) nextErrors.deliverySlotId = "Choose a delivery slot for your chilled items.";
    const chosenSlot = slots.find((slot) => slot.id === slotId);
    if (hasPerishables && chosenSlot && (now >= new Date(chosenSlot.cutOffAt).getTime() || chosenSlot.reserved >= chosenSlot.capacity)) nextErrors.deliverySlotId = "That delivery slot is no longer available. Please choose another.";
    if ([...items].some((item) => !prices.has(item.variantId))) setSubmitError("A cart item is no longer available in the mock catalogue. Please review your cart.");
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length || items.length === 0 || blockedItems.length || [...items].some((item) => !prices.has(item.variantId))) return;
    setSubmitting(true);
    window.setTimeout(() => {
      const orderId = `DEMO-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
      const chosenSlot = slots.find((slot) => slot.id === slotId);
      const order: Order = {
        id: orderId,
        orderNumber: orderId,
        customerName: values.customerName.trim(),
        phone: values.phone,
        address: { city, areaOrSector: values.areaOrSector, street: values.street, houseNumber: values.houseNumber, landmark: values.landmark || undefined, notes: values.notes || undefined, phone: values.phone },
        items: items.map((item) => ({ ...item, unitPriceRupees: prices.get(item.variantId) ?? 0 })),
        paymentMethod,
        status: paymentMethod === "bank_transfer" ? "pending_payment" : "confirmed",
        deliverySlot: chosenSlot,
        subtotalRupees: subtotal,
        deliveryFeeRupees: siteConfig.deliveryFeeRupees,
        totalRupees: getOrderTotal(subtotal),
        createdAt: new Date().toISOString(),
      };
      saveDemoOrder(order);
      clearCart();
      router.push(`/checkout/success/${orderId}`);
    }, 250);
  }

  return <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
    <p className="text-base font-semibold uppercase tracking-[0.16em] text-ghee-amber">Almost there</p>
    <h1 className="mt-2 font-display text-4xl font-semibold text-pail-blue">Checkout</h1>
    <p className="mt-2 text-ink-muted">Guest checkout — no account needed.</p>
    <form className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]" onSubmit={submit} noValidate>
      <div className="space-y-5">
        {submitError && <div role="alert" aria-live="assertive" className="rounded-xl border border-danger/30 bg-danger/5 p-4 text-sm text-danger">{submitError}</div>}
        <Section title="Contact"><div className="grid gap-4 sm:grid-cols-2"><Field name="customerName" label="Full name" value={values.customerName} onChange={(v) => update("customerName", v)} error={errors.customerName} required autoComplete="name" placeholder="Your name"/><Field name="phone" label="Mobile number" value={values.phone} onChange={(v) => update("phone", v)} error={errors["address.phone"]} required type="tel" autoComplete="tel" placeholder="03XX XXXXXXX"/></div><p className="mt-3 text-sm text-ink-muted">We’ll use this number for delivery updates. Format: +92 3XX XXXXXXX.</p></Section>
        <Section title="Delivery address"><div className="grid gap-4 sm:grid-cols-2"><div className="space-y-1.5"><label htmlFor="city" className="text-sm font-semibold">City <span aria-hidden="true">*</span></label><Select id="city" name="city" value={city} onChange={(event) => selectCity(event.target.value)} aria-invalid={Boolean(errors["address.city"])}>{supportedCities.map((supportedCity) => <option key={supportedCity} value={supportedCity}>{supportedCity}</option>)}</Select>{errors["address.city"] && <p className="text-sm text-danger">{errors["address.city"]}</p>}</div><Field name="areaOrSector" label="Area / sector / phase" value={values.areaOrSector} onChange={(v) => update("areaOrSector", v)} error={errors["address.areaOrSector"]} required placeholder="e.g. DHA Phase 5"/><Field name="street" label="Street / road" value={values.street} onChange={(v) => update("street", v)} error={errors["address.street"]} required placeholder="Street or road"/><Field name="houseNumber" label="House / flat number" value={values.houseNumber} onChange={(v) => update("houseNumber", v)} error={errors["address.houseNumber"]} required placeholder="House / flat"/><Field name="landmark" label="Landmark (optional)" value={values.landmark} onChange={(v) => update("landmark", v)} placeholder="Nearby landmark"/><div className="space-y-1.5 sm:col-span-2"><label htmlFor="notes" className="text-sm font-semibold">Delivery notes (optional)</label><textarea id="notes" name="notes" value={values.notes} onChange={(event) => update("notes", event.target.value)} maxLength={500} rows={3} className="w-full rounded-xl border border-border bg-surface p-3 text-base" placeholder="Anything that helps us find you"/></div></div>
        {hasPerishables && <div className="mt-6 border-t border-border pt-5"><h3 className="font-semibold text-ink">Lahore delivery slot</h3><p className="mt-1 text-sm text-ink-muted">Mock availability only; timings and cut-offs need confirmation.</p><div className="mt-3 grid gap-3 sm:grid-cols-2">{slots.map((slot) => { const unavailable = now >= new Date(slot.cutOffAt).getTime() || slot.reserved >= slot.capacity; const dayLabel = new Intl.DateTimeFormat("en-PK", { weekday: "short", day: "numeric", month: "short", timeZone: "Asia/Karachi" }).format(new Date(`${slot.id.slice(0, 10)}T12:00:00+05:00`)); return <label key={slot.id} className={`flex cursor-pointer gap-3 rounded-xl border p-4 ${slotId === slot.id ? "border-pail-blue bg-vanilla-cream" : "border-border"} ${unavailable ? "cursor-not-allowed opacity-50" : ""}`}><input type="radio" name="deliverySlot" value={slot.id} checked={slotId === slot.id} disabled={unavailable} onChange={() => setSlotId(slot.id)} className="mt-1 accent-pail-blue"/><span><span className="block font-semibold">{slot.label} · {dayLabel}</span><span className="text-sm text-ink-muted">{slot.startTime}–{slot.endTime}</span>{unavailable && <span className="block text-sm text-danger">Cut-off passed or slot unavailable</span>}</span></label>;})}</div>{errors.deliverySlotId && <p role="alert" className="mt-2 text-sm text-danger">{errors.deliverySlotId}</p>}</div>}
        {blockedItems.length > 0 && <p role="alert" className="mt-4 rounded-xl bg-danger/5 p-4 text-sm text-danger">Fresh Cream and Butter require cold-chain delivery and are currently available only in Lahore. Remove perishable items to ship Desi Ghee and Honey nationwide, or select Lahore as your delivery city.</p>}
        </Section>
        <Section title="Payment"><fieldset><legend className="sr-only">Choose a payment method</legend><div className="space-y-3">{([ ["cod", "Cash on Delivery"], ["bank_transfer", "Bank Transfer / Raast"] ] as const).map(([value, label]) => <label key={value} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border p-4 ${paymentMethod === value ? "border-pail-blue bg-vanilla-cream" : "border-border"}`}><input type="radio" name="paymentMethod" value={value} checked={paymentMethod === value} onChange={() => setPaymentMethod(value)} className="accent-pail-blue"/><span className="font-semibold">{label}{value === "cod" && <span className="ms-2 text-sm font-normal text-ink-muted">(default)</span>}</span></label>)}</div></fieldset>{paymentMethod === "bank_transfer" && <div className="mt-4 space-y-3 rounded-xl bg-canvas p-4"><p className="font-semibold">Bank transfer details — TODO</p><p className="text-sm text-ink-muted">Bank, account title, IBAN and Raast ID have not been provided. Do not transfer payment until verified details are published. Bank transfer orders remain pending until manually verified.</p><label className="block text-sm font-semibold" htmlFor="receipt">Optional receipt (not uploaded)</label><Input id="receipt" type="file" accept="image/*,application/pdf" onChange={(event) => setReceiptName(event.target.files?.[0]?.name ?? "")}/>{receiptName && <p className="text-sm text-ink-muted">Selected locally: {receiptName}. No file has been uploaded.</p>}</div>}</Section>
      </div>
      <aside className="h-fit rounded-2xl border border-border bg-surface p-5 shadow-soft lg:sticky lg:top-24"><h2 className="font-display text-2xl font-semibold text-pail-blue">Order summary</h2>{items.length === 0 ? <p className="mt-4 text-ink-muted">Your cart is empty.</p> : <ul className="mt-4 divide-y divide-border">{items.map((item) => { const unitPrice = prices.get(item.variantId) ?? 0; return <li key={item.variantId} className="flex justify-between gap-3 py-3 text-sm"><span>{item.productName} <span className="text-ink-muted">({[item.optionValue, item.size].filter(Boolean).join(" · ")} × {item.quantity})</span></span><span className="shrink-0 font-semibold">{formatPKR(unitPrice * item.quantity)}</span></li>;})}</ul>}<div className="mt-4 space-y-3 border-t border-border pt-4"><div className="flex justify-between text-sm"><span>Subtotal</span><span>{formatPKR(subtotal)}</span></div><div className="flex justify-between text-sm"><span>Delivery fee</span><span>{formatPKR(siteConfig.deliveryFeeRupees)}</span></div><div className="flex justify-between border-t border-border pt-3 font-semibold"><span>Total</span><span>{formatPKR(getOrderTotal(subtotal))}</span></div></div><Button type="submit" disabled={submitting || items.length === 0 || blockedItems.length > 0} className="mt-5 w-full">{submitting ? "Preparing demo order…" : "Place demo order"}</Button><p className="mt-3 text-center text-sm text-ink-muted">Demo only — no real order or payment is created.</p></aside>
    </form>
    <p className="sr-only" aria-live="polite">{Object.keys(errors).length ? `Please correct ${Object.keys(errors).length} checkout fields.` : ""}</p>
  </div>;
}
