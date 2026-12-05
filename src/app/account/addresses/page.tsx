"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { supportedCities } from "@/config/cities";
import { getSavedAddresses, removeSavedAddress, saveAddress } from "@/lib/demo-orders";
import { addressSchema } from "@/lib/validation/address";
import type { SavedAddress } from "@/types/order";

type Fields = Omit<SavedAddress, "id">;
const blank: Fields = { label: "Home", city: "Lahore", areaOrSector: "", street: "", houseNumber: "", landmark: "", phone: "" };

export default function AccountAddressesPage() {
  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [fields, setFields] = useState<Fields>(blank);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => { setAddresses(getSavedAddresses()); setLoaded(true); }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = addressSchema.safeParse({ ...fields, phone: fields.phone.replace(/[\s-]/g, ""), landmark: fields.landmark || undefined });
    if (!result.success) {
      setErrors(Object.fromEntries(result.error.issues.map((issue) => [issue.path.join("."), issue.message])));
      return;
    }
    const saved: SavedAddress = { ...result.data, label: fields.label.trim() || "Saved address", id: crypto.randomUUID() };
    saveAddress(saved);
    setAddresses(getSavedAddresses());
    setFields(blank);
    setErrors({});
  }

  function remove(id: string) {
    removeSavedAddress(id);
    setAddresses(getSavedAddresses());
  }

  return <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
    <Link href="/account" className="text-sm font-semibold text-pail-blue underline">← Account</Link>
    <h1 className="mt-4 font-display text-4xl font-semibold text-pail-blue">Saved addresses</h1>
    <p className="mt-2 text-ink-muted">Saved locally in this browser only. No account or server sync is connected.</p>

    {!loaded ? <div role="status" className="mt-7 h-28 animate-pulse rounded-2xl bg-butter-tint"><span className="sr-only">Loading saved addresses…</span></div> : addresses.length === 0 ? <p className="mt-7 rounded-xl border border-border bg-canvas p-5 text-sm text-ink-muted">No saved addresses yet. Add one below; use demo details only.</p> : <ul className="mt-7 grid gap-4 sm:grid-cols-2">{addresses.map((address) => <li key={address.id} className="rounded-2xl border border-border bg-surface p-5 shadow-soft"><div className="flex items-start justify-between gap-3"><h2 className="font-semibold text-pail-blue">{address.label}</h2><button type="button" onClick={() => remove(address.id)} className="min-h-11 rounded-full px-3 text-sm font-semibold text-danger underline">Remove</button></div><p className="mt-3 text-sm leading-6 text-ink-muted">{address.houseNumber}, {address.street}<br/>{address.areaOrSector}, {address.city}<br/>{address.phone}{address.landmark ? <><br/>Near {address.landmark}</> : null}</p></li>)}</ul>}

    <form onSubmit={submit} className="mt-8 space-y-5 rounded-2xl border border-border bg-surface p-5 shadow-soft sm:p-7" noValidate>
      <h2 className="font-display text-2xl font-semibold text-pail-blue">Add an address</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="label" label="Address label" value={fields.label} onChange={(v) => update("label", v)} placeholder="Home, work…" />
        <div className="space-y-1.5"><label htmlFor="city" className="text-sm font-semibold">City</label><Select id="city" value={fields.city} onChange={(event) => update("city", event.target.value as Fields["city"])}>{supportedCities.map((city) => <option key={city} value={city}>{city}</option>)}</Select>{errors.city && <p className="text-sm text-danger">{errors.city}</p>}</div>
        <Field id="areaOrSector" label="Area / sector / phase" required value={fields.areaOrSector} onChange={(v) => update("areaOrSector", v)} error={errors.areaOrSector} />
        <Field id="street" label="Street / road" required value={fields.street} onChange={(v) => update("street", v)} error={errors.street} />
        <Field id="houseNumber" label="House / flat number" required value={fields.houseNumber} onChange={(v) => update("houseNumber", v)} error={errors.houseNumber} />
        <Field id="phone" label="Mobile number" required type="tel" value={fields.phone} onChange={(v) => update("phone", v)} error={errors.phone} placeholder="03XX XXXXXXX" />
        <Field id="landmark" label="Landmark (optional)" value={fields.landmark ?? ""} onChange={(v) => update("landmark", v)} />
      </div>
      <Button type="submit">Save address on this device</Button>
    </form>
    <p aria-live="polite" className="sr-only">{Object.keys(errors).length ? "Please correct the address fields." : ""}</p>
  </main>;
}

function Field({ id, label, value, onChange, error, required, type = "text", placeholder }: { id: string; label: string; value: string; onChange: (value: string) => void; error?: string; required?: boolean; type?: string; placeholder?: string }) {
  return <div className="space-y-1.5"><label htmlFor={id} className="text-sm font-semibold">{label}{required && <span aria-hidden="true"> *</span>}</label><Input id={id} type={type} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} required={required} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined}/>{error && <p id={`${id}-error`} className="text-sm text-danger">{error}</p>}</div>;
}
