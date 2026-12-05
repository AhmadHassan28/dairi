import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { formatDate, formatPKR } from "@/lib/format";
import type { Product } from "@/types/product";

type ProductRailProps = { title: string; products: Product[]; tone?: "canvas" | "vanilla" };

export function ProductRail({ title, products, tone = "canvas" }: ProductRailProps) {
  return (
    <section className={tone === "vanilla" ? "bg-vanilla-cream" : "bg-canvas"}>
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <h2 className="font-display text-3xl font-semibold text-pail-blue sm:text-4xl">{title}</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {products.map((product) => {
            const variant = product.variants[0];
            return (
              <article key={product.slug} className="group min-w-0">
                <Link href={`/product/${product.slug}`} className="block overflow-hidden rounded-2xl bg-white shadow-soft">
                  <div className="relative aspect-square">
                    <Image src={product.imageSrc} alt={product.imageAlt} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 280px" className="object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                </Link>
                <div className="pt-4">
                  <Badge tone={product.fulfillmentZone === "lahore_cold_chain" ? "amber" : "green"}>{product.fulfillmentZone === "lahore_cold_chain" ? "Lahore only" : "Available in 4 cities"}</Badge>
                  <h3 className="mt-3 font-display text-lg font-semibold leading-tight text-pail-blue sm:text-xl"><Link href={`/product/${product.slug}`}>{product.name}</Link></h3>
                  <p className="mt-2 text-xs text-ink-muted">Batch date: {formatDate(product.batch.productionOrHarvestDate)}</p>
                  <p className="mt-2 text-sm font-semibold text-olive">{formatPKR(variant.priceRupees)}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
