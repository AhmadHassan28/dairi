"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import AddToCartButton from "@/components/product/AddToCartButton";
import PriceTag from "@/components/product/PriceTag";
import ShippingBadge from "@/components/product/ShippingBadge";
import SizeSelector from "@/components/product/SizeSelector";
import ProductOptionSelector from "@/components/product/ProductOptionSelector";
import { useCity } from "@/hooks/useCity";
import { canShipToCity } from "@/lib/delivery";
import type { Product } from "@/types/product";

export default function ProductCard({ product }: { product: Product }) {
  const { city } = useCity();
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0]?.id ?? "");
  const selectedVariant = product.variants.find((variant) => variant.id === selectedVariantId) ?? product.variants[0];
  const selectedOption = selectedVariant?.optionValue ?? product.option?.values[0] ?? "";
  const sizeVariants = product.option ? product.variants.filter((variant) => variant.optionValue === selectedOption) : product.variants;
  const canOrder = canShipToCity(product, city);

  return (
    <article className="flex min-w-0 flex-col">
      <Link href={`/product/${product.slug}`} className="group relative block overflow-hidden rounded-2xl bg-surface shadow-soft">
        <div className="relative aspect-[4/3]">
          <Image src={product.imageSrc} alt={product.imageAlt} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 280px" className="object-cover transition duration-500 group-hover:scale-105" />
        </div>
      </Link>
      <div className="flex flex-1 flex-col pt-3">
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-display text-lg font-semibold leading-tight text-pail-blue"><Link href={`/product/${product.slug}`}>{product.name}</Link></h2>
          <ShippingBadge fulfillmentZone={product.fulfillmentZone} />
        </div>
        <p className="mt-2 line-clamp-2 text-base leading-6 text-ink-muted lg:hidden">{product.description}</p>
        <div className="mt-3">
          {product.option && <ProductOptionSelector compact option={product.option} selectedValue={selectedOption} onSelect={(value) => setSelectedVariantId(product.variants.find((variant) => variant.optionValue === value)?.id ?? "")} />}
          <div className={product.option ? "mt-2" : ""}><SizeSelector compact variants={sizeVariants} selectedVariantId={selectedVariantId} onSelect={setSelectedVariantId} /></div>
        </div>
        <div className="mt-2 flex items-center justify-between gap-3">
          <PriceTag amountRupees={selectedVariant?.priceRupees ?? 0} />
          <span className="text-sm text-ink-muted">Batch {product.batch.productionOrHarvestDate}</span>
        </div>
        <div className="mt-0">
          <AddToCartButton disabled={!canOrder} label={canOrder ? "Add to cart" : "Lahore only"} product={product} variantId={selectedVariant?.id} />
        </div>
      </div>
    </article>
  );
}
