"use client";

import Image from "next/image";
import Link from "next/link";

import AddToCartButton from "@/components/product/AddToCartButton";
import { Badge } from "@/components/ui/Badge";
import { formatDate, formatPKR } from "@/lib/format";
import { canShipToCity } from "@/lib/delivery";
import { useCity } from "@/hooks/useCity";
import type { Product } from "@/types/product";

type ProductRailProps = { title: string; products: Product[]; tone?: "canvas" | "vanilla" };

export function ProductRail({ title, products, tone = "canvas" }: ProductRailProps) {
  const { city } = useCity();
  return (
    <section className={tone === "vanilla" ? "bg-vanilla-cream" : "bg-canvas"}>
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex items-center justify-between gap-4">
          <div className="section-ribbon"><span className="font-display text-3xl font-semibold text-honey-gold">{tone === "vanilla" ? "02" : "03"}</span><h2 className="font-display text-xl font-semibold sm:text-3xl">{title}</h2></div>
          <p className="hidden max-w-xs text-right text-base text-ink-muted sm:block">{tone === "vanilla" ? "Fresh chilled dairy, prepared for Lahore." : "Pantry favourites available in four supported cities."}</p>
        </div>
        <div className={`mt-8 grid grid-cols-2 gap-4 ${products.length <= 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"}`}>
          {products.map((product) => {
            const variant = product.variants[0];
            return (
              <article key={product.slug} className="group min-w-0">
                <Link href={`/product/${product.slug}`} className="block overflow-hidden rounded-2xl border border-border bg-white shadow-soft">
                  <div className="relative aspect-square">
                    <Image src={product.imageSrc} alt={product.imageAlt} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 280px" className="object-cover transition duration-500 group-hover:scale-105" />
                    <span className="absolute left-3 top-3 rounded-full bg-meadow-green px-3 py-1 text-sm font-semibold text-white">{product.fulfillmentZone === "lahore_cold_chain" ? "Fresh" : "Ships to 4 cities"}</span>
                  </div>
                </Link>
                <div className="flex min-h-56 flex-col border-x border-b border-border bg-white px-4 pb-4 pt-3">
                  <Badge tone={product.fulfillmentZone === "lahore_cold_chain" ? "amber" : "green"}>{product.fulfillmentZone === "lahore_cold_chain" ? "Lahore only" : "Available in 4 cities"}</Badge>
                  <h3 className="mt-3 font-display text-lg font-semibold leading-tight text-pail-blue sm:text-xl"><Link href={`/product/${product.slug}`}>{product.name}</Link></h3>
                  <p className="mt-2 text-sm text-ink-muted">Batch date: {formatDate(product.batch.productionOrHarvestDate)}</p>
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-3"><p className="text-base font-semibold text-ghee-amber">{formatPKR(variant.priceRupees)}</p><AddToCartButton disabled={!canShipToCity(product, city)} label={canShipToCity(product, city) ? "Add to cart" : "Lahore only"} product={product} variantId={variant.id} /></div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
