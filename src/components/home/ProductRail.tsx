"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCity } from "@/hooks/useCity";
import { useCartStore } from "@/store/cart";
import { useStoreUi } from "@/components/layout/StoreUiProvider";
import { canShipToCity } from "@/lib/delivery";
import { formatDate, formatPKR } from "@/lib/format";
import type { Product } from "@/types/product";

type ProductRailProps = {
  title: string;
  products: Product[];
  tone?: "canvas" | "vanilla";
};

export function ProductRail({ title, products, tone = "canvas" }: ProductRailProps) {
  const { city } = useCity();
  const addItem = useCartStore((state) => state.addItem);
  const { setCartDrawerOpen } = useStoreUi();

  const [selectedSizes, setSelectedSizes] = useState<Record<string, number>>(() =>
    Object.fromEntries(products.map((p) => [p.id, 0])),
  );
  const [butterStyle, setButterStyle] = useState<"Unsalted" | "Lightly Salted">("Unsalted");

  const isLahoreSection = tone === "vanilla";

  const handleQuickAdd = (product: Product) => {
    const sizeIdx = selectedSizes[product.id] ?? 0;
    const sizePool = product.option
      ? product.variants.filter((v) => v.optionValue === butterStyle)
      : product.variants;
    const variant = sizePool[sizeIdx] ?? sizePool[0];
    if (!variant) return;

    addItem({
      productId: product.id,
      variantId: variant.id,
      productName: product.name,
      size: variant.size,
      optionValue: variant.optionValue,
      unitPriceRupees: variant.priceRupees,
      fulfillmentZone: product.fulfillmentZone,
    });
    setCartDrawerOpen(true);
  };

  if (isLahoreSection) {
    return (
      <section
        id="lahore-fresh"
        className="w-full bg-vanilla-cream border-y border-cream-border py-16 sm:py-20"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-6 mb-10">
            <div className="relative inline-flex items-center gap-5 sm:gap-6 bg-deep-blue text-light-on-primary rounded-xl px-6 sm:px-8 py-4 sm:py-5">
              <div
                className="absolute -left-1 top-1/2 -translate-y-1/2 w-3.5 h-6 bg-vanilla-cream rounded-r-full"
                aria-hidden="true"
              />
              <div
                className="absolute -right-1 top-1/2 -translate-y-1/2 w-3.5 h-6 bg-vanilla-cream rounded-l-full"
                aria-hidden="true"
              />
              <span className="font-display text-display-lg-mobile sm:text-display-lg text-honey-gold tabular-nums">
                02
              </span>
              <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-on-primary uppercase tracking-tight">
                {title}
              </h2>
            </div>

            <p className="font-body text-body-lg text-ink-dark max-w-md">
              Chilled morning &amp; evening slots in Lahore only.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {products.map((product) => {
              const sizePool = product.option
                ? product.variants.filter((v) => v.optionValue === butterStyle)
                : product.variants;
              const activeIdx = selectedSizes[product.id] ?? 0;
              const activeVariant = sizePool[activeIdx] ?? sizePool[0];
              const canOrder = canShipToCity(product, city);

              return (
                <article
                  key={product.id}
                  className="bg-card-surface border border-cream-border rounded-lg p-6 flex flex-col justify-between gap-5 shadow-sm"
                >
                  <div className="flex flex-col gap-4">
                    <Link
                      href={`/product/${product.slug}`}
                      className="relative bg-vanilla-cream rounded-md overflow-hidden aspect-square w-full text-left group block"
                    >
                      <Image
                        src={product.imageSrc}
                        alt={product.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 560px"
                        className="object-cover group-hover:scale-[1.02] transition-transform"
                      />
                      <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-meadow-green text-light-on-fresh px-3.5 py-1 font-label text-label-md">
                        Fresh
                      </span>
                    </Link>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Link
                        href={`/product/${product.slug}`}
                        className="font-headline text-headline-md text-ink-dark hover:text-pail-blue text-left"
                      >
                        {product.name}
                      </Link>
                      <span className="inline-flex items-center rounded-full bg-card-surface border-2 border-honey-gold text-ink-dark px-3.5 py-1 font-label text-label-md">
                        Lahore only
                      </span>
                    </div>

                    <p className="font-body text-body-md text-ink-muted">
                      Batch date: {formatDate(product.batch.productionOrHarvestDate)} •{" "}
                      {product.shortTagline}
                    </p>

                    <div
                      className="flex flex-wrap items-center gap-2.5"
                      role="group"
                      aria-label={`${product.name} size`}
                    >
                      {sizePool.map((variant, idx) => {
                        const pressed = activeIdx === idx;
                        return (
                          <button
                            key={variant.id}
                            type="button"
                            onClick={() =>
                              setSelectedSizes((prev) => ({ ...prev, [product.id]: idx }))
                            }
                            aria-pressed={pressed}
                            className={`rounded-full px-4 py-1.5 font-label text-label-md transition-colors ${
                              pressed
                                ? "bg-pail-blue text-light-on-primary"
                                : "bg-vanilla-cream text-ink-dark border border-cream-border hover:bg-honey-gold"
                            }`}
                          >
                            {variant.size}
                          </button>
                        );
                      })}
                      {product.option && (
                        <button
                          type="button"
                          onClick={() =>
                            setButterStyle((prev) =>
                              prev === "Unsalted" ? "Lightly Salted" : "Unsalted",
                            )
                          }
                          className="font-label text-label-md text-pail-blue underline underline-offset-4 ms-1"
                        >
                          {butterStyle}
                        </button>
                      )}
                    </div>
                  </div>

                  <footer className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-cream-border">
                    <span className="font-headline text-title-lg text-ink-dark tabular-nums">
                      {formatPKR(activeVariant?.priceRupees ?? 0)}
                    </span>
                    <div className="flex items-center gap-2.5">
                      <Link
                        href={`/product/${product.slug}`}
                        className="rounded-full border-2 border-cream-border bg-card-surface text-ink-dark px-4 py-2.5 font-label text-label-md hover:border-pail-blue transition-colors"
                      >
                        Details
                      </Link>
                      <button
                        type="button"
                        disabled={!canOrder}
                        onClick={() => handleQuickAdd(product)}
                        className="inline-flex items-center justify-center rounded-full bg-pail-blue text-light-on-primary px-6 py-3 font-label text-label-lg hover:bg-deep-blue transition-colors disabled:cursor-not-allowed disabled:bg-vanilla-cream disabled:text-ink-muted disabled:border disabled:border-cream-border"
                      >
                        {canOrder ? "Add to Cart" : "Lahore only"}
                      </button>
                    </div>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="pantry-favourites"
      className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12 py-16 sm:py-20"
    >
      <div className="flex flex-wrap items-center justify-between gap-6 mb-10">
        <div className="relative inline-flex items-center gap-5 sm:gap-6 bg-pail-blue text-light-on-primary rounded-xl px-6 sm:px-8 py-4 sm:py-5">
          <div
            className="absolute -left-1 top-1/2 -translate-y-1/2 w-3.5 h-6 bg-canvas-bg rounded-r-full"
            aria-hidden="true"
          />
          <div
            className="absolute -right-1 top-1/2 -translate-y-1/2 w-3.5 h-6 bg-canvas-bg rounded-l-full"
            aria-hidden="true"
          />
          <span className="font-display text-display-lg-mobile sm:text-display-lg text-honey-gold tabular-nums">
            03
          </span>
          <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-on-primary uppercase tracking-tight">
            {title}
          </h2>
        </div>

        <p className="font-body text-body-lg text-ink-muted max-w-md">
          Delivering to Lahore, Islamabad, Rawalpindi &amp; Karachi.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {products.map((product) => {
          const activeIdx = selectedSizes[product.id] ?? 0;
          const activeVariant = product.variants[activeIdx] ?? product.variants[0];

          return (
            <article
              key={product.id}
              className="bg-card-surface border border-cream-border rounded-lg p-6 flex flex-col justify-between gap-5 shadow-sm"
            >
              <div className="flex flex-col gap-3">
                <Link
                  href={`/product/${product.slug}`}
                  className="relative bg-vanilla-cream rounded-md overflow-hidden aspect-square w-full text-left group block"
                >
                  <Image
                    src={product.imageSrc}
                    alt={product.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover group-hover:scale-[1.02] transition-transform"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center rounded-full bg-meadow-green text-light-on-fresh px-3 py-1 font-label text-label-md">
                    Ships to 4 cities
                  </span>
                </Link>
                <Link
                  href={`/product/${product.slug}`}
                  className="font-headline text-title-lg text-ink-dark hover:text-pail-blue text-left"
                >
                  {product.name}
                </Link>
                <p className="font-body text-body-md text-ink-muted">
                  Batch date: {formatDate(product.batch.productionOrHarvestDate)}
                </p>
                <div
                  className="flex flex-wrap gap-2"
                  role="group"
                  aria-label={`${product.name} size`}
                >
                  {product.variants.map((variant, idx) => {
                    const pressed = activeIdx === idx;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() =>
                          setSelectedSizes((prev) => ({ ...prev, [product.id]: idx }))
                        }
                        aria-pressed={pressed}
                        className={`rounded-full px-3.5 py-1 font-label text-label-md transition-colors ${
                          pressed
                            ? "bg-pail-blue text-light-on-primary"
                            : "bg-vanilla-cream text-ink-dark border border-cream-border hover:bg-honey-gold"
                        }`}
                      >
                        {variant.size}
                      </button>
                    );
                  })}
                </div>
              </div>
              <footer className="flex items-center justify-between gap-3 pt-3 border-t border-cream-border">
                <span className="font-headline text-title-lg text-ink-dark tabular-nums">
                  {formatPKR(activeVariant?.priceRupees ?? 0)}
                </span>
                <button
                  type="button"
                  onClick={() => handleQuickAdd(product)}
                  className="inline-flex items-center justify-center rounded-full bg-pail-blue text-light-on-primary px-5 py-2.5 font-label text-label-md hover:bg-deep-blue transition-colors"
                >
                  Add to Cart
                </button>
              </footer>
            </article>
          );
        })}
      </div>
    </section>
  );
}
