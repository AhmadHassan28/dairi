"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import ShippingBadge from "@/components/product/ShippingBadge";
import { mockProducts } from "@/data/mock";
import { formatPKR } from "@/lib/format";
import { useCartStore } from "@/store/cart";
import type { CartItem } from "@/types/cart";

export default function CartLine({ item, blocked = false }: { item: CartItem; blocked?: boolean }) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const product = mockProducts.find((entry) => entry.id === item.productId);
  const variant = product?.variants.find((entry) => entry.id === item.variantId);
  return (
    <article className={`flex gap-4 border-b border-border py-5 ${blocked ? "opacity-50 grayscale" : ""}`}>
      {product && <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-vanilla-cream"><Image src={product.imageSrc} alt={product.imageAlt} fill sizes="80px" className="object-cover" /></div>}
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2"><div><h3 className="font-semibold text-pail-blue">{item.productName}</h3><p className="mt-1 text-sm text-ink-muted">{[item.optionValue, item.size].filter(Boolean).join(" · ")}</p></div><button type="button" aria-label={`Remove ${item.productName}`} onClick={() => removeItem(item.variantId)} className="flex size-11 shrink-0 items-center justify-center rounded-full text-ink-muted hover:bg-vanilla-cream hover:text-danger"><Trash2 aria-hidden="true" className="size-4" /></button></div>
        <div className="mt-2"><ShippingBadge fulfillmentZone={item.fulfillmentZone} /></div>
        <div className="mt-3 flex items-center justify-between gap-3"><div className="flex items-center rounded-full border border-border"><button type="button" aria-label={`Decrease ${item.productName} quantity`} onClick={() => updateQuantity(item.variantId, item.quantity - 1)} className="flex size-11 items-center justify-center rounded-full hover:bg-vanilla-cream"><Minus className="size-4" /></button><span className="min-w-8 text-center text-sm font-semibold" aria-live="polite">{item.quantity}</span><button type="button" aria-label={`Increase ${item.productName} quantity`} onClick={() => updateQuantity(item.variantId, item.quantity + 1)} className="flex size-11 items-center justify-center rounded-full hover:bg-vanilla-cream"><Plus className="size-4" /></button></div><p className="text-sm font-semibold text-ink">{formatPKR((variant?.priceRupees ?? 0) * item.quantity)}</p></div>
      </div>
    </article>
  );
}
