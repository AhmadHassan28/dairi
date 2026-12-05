"use client";

import { useState } from "react";

import AddToCartButton from "@/components/product/AddToCartButton";
import PriceTag from "@/components/product/PriceTag";
import ShippingBadge from "@/components/product/ShippingBadge";
import SizeSelector from "@/components/product/SizeSelector";
import ProductOptionSelector from "@/components/product/ProductOptionSelector";
import Accordion from "@/components/ui/Accordion";
import { useCity } from "@/hooks/useCity";
import { canShipToCity } from "@/lib/delivery";
import type { Product } from "@/types/product";

export default function ProductPurchasePanel({ product }: { product: Product }) {
  const { city } = useCity();
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0]?.id ?? "");
  const selectedVariant = product.variants.find((variant) => variant.id === selectedVariantId) ?? product.variants[0];
  const selectedOption = selectedVariant?.optionValue ?? product.option?.values[0] ?? "";
  const sizeVariants = product.option ? product.variants.filter((variant) => variant.optionValue === selectedOption) : product.variants;
  const canOrder = canShipToCity(product, city);

  return (
    <div className="pb-28 lg:pb-0">
      <div className="flex flex-wrap items-center gap-3"><ShippingBadge fulfillmentZone={product.fulfillmentZone} /><span className="text-sm text-ink-muted">Delivering to {city}</span></div>
      <div className="mt-5"><PriceTag amountRupees={selectedVariant?.priceRupees ?? 0} /></div>
      {product.option && <div className="mt-6"><ProductOptionSelector option={product.option} selectedValue={selectedOption} onSelect={(value) => setSelectedVariantId(product.variants.find((variant) => variant.optionValue === value)?.id ?? "")} /></div>}
      <div className="mt-6"><p className="mb-3 text-sm font-semibold text-ink">Choose a pack size</p><SizeSelector variants={sizeVariants} selectedVariantId={selectedVariantId} onSelect={setSelectedVariantId} /></div>
      <div className="mt-6 rounded-2xl border-2 border-honey-gold bg-vanilla-cream p-4"><p className="font-semibold text-ink">Delivery check</p><p className="mt-2 text-base leading-6 text-ink-muted">{canOrder ? product.fulfillmentZone === "lahore_cold_chain" ? "Cold-chain delivery is available in Lahore." : "Delivery is available in Lahore, Islamabad, Rawalpindi, and Karachi." : "Fresh cream and butter require cold-chain delivery and are currently available only in Lahore."}</p></div>
      <div className="mt-6 hidden lg:block"><AddToCartButton disabled={!canOrder} label={canOrder ? "Add to cart" : "Lahore only"} product={product} variantId={selectedVariant?.id} /></div>
      <div className="mt-6 space-y-3"><Accordion title="Storage"><p>{product.batch.storageNote}</p></Accordion><Accordion title="Ingredients and process"><p>{product.ingredients}</p><p className="mt-2">{product.originOrProcessNote}</p></Accordion></div>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface/95 p-3 shadow-[0_-4px_16px_rgba(31,36,51,.08)] backdrop-blur lg:hidden"><div className="mx-auto flex max-w-7xl items-center gap-3"><div className="min-w-0 flex-1"><p className="truncate text-xs text-ink-muted">{[selectedVariant?.optionValue, selectedVariant?.size].filter(Boolean).join(" · ")}</p><PriceTag amountRupees={selectedVariant?.priceRupees ?? 0} /></div><div className="w-40"><AddToCartButton disabled={!canOrder} label={canOrder ? "Add to cart" : "Lahore only"} product={product} variantId={selectedVariant?.id} /></div></div></div>
    </div>
  );
}
