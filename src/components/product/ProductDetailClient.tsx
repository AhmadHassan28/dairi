"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, ChevronDown, Info } from "lucide-react";
import { MalaiMiniBadge } from "@/components/brand/MalaiIllustrations";
import { useStoreUi } from "@/components/layout/StoreUiProvider";
import { supportedCities } from "@/config/cities";
import { siteConfig } from "@/config/site";
import { mockProducts } from "@/data/mock";
import { useCity } from "@/hooks/useCity";
import { canShipToCity } from "@/lib/delivery";
import { formatDate, formatPKR } from "@/lib/format";
import { useCartStore } from "@/store/cart";
import type { Product } from "@/types/product";

export default function ProductDetailClient({ product }: { product: Product }) {
  const { city } = useCity();
  const addItem = useCartStore((state) => state.addItem);
  const { setCartDrawerOpen } = useStoreUi();

  const isPerishable = product.fulfillmentZone === "lahore_cold_chain";
  const initialStyle = product.option?.values[0];
  const [selectedStyle, setSelectedStyle] = useState<string | undefined>(initialStyle);
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [cityCheckState, setCityCheckState] = useState<{
    baseCity: string;
    selected: string;
  }>({ baseCity: city, selected: city });
  const [activeTileIdx, setActiveTileIdx] = useState(0);

  const cityCheck =
    cityCheckState.baseCity === city ? cityCheckState.selected : city;

  const sizePool = product.option
    ? product.variants.filter((v) => v.optionValue === selectedStyle)
    : product.variants;
  const activeVariant = sizePool[selectedSizeIdx] ?? sizePool[0];
  const activeTile = product.galleryTiles[activeTileIdx] ?? product.galleryTiles[0];

  const canOrderInSelectedCity = canShipToCity(product, city);
  const isDeliverableToCheckCity = canShipToCity(product, cityCheck);

  const relatedProducts = mockProducts.filter((p) => p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    if (!activeVariant || !canOrderInSelectedCity) return;
    addItem(
      {
        productId: product.id,
        variantId: activeVariant.id,
        productName: product.name,
        size: activeVariant.size,
        optionValue: activeVariant.optionValue,
        unitPriceRupees: activeVariant.priceRupees,
        fulfillmentZone: product.fulfillmentZone,
      },
      qty,
    );
    setCartDrawerOpen(true);
  };

  return (
    <main id="top" className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12 py-8 sm:py-10">
      {/* BREADCRUMB */}
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex items-center gap-2 font-body text-body-md text-ink-muted"
      >
        <Link href="/" className="hover:text-pail-blue">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link href={`/category/${product.category}`} className="hover:text-pail-blue">
          {product.categoryLabel}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink-dark">{product.name}</span>
      </nav>

      {/* TWO-COLUMN PRODUCT HERO */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pb-16">
        {/* Left: Large Image Gallery + 4 Thumbnails */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="relative bg-vanilla-cream border border-cream-border rounded-xl overflow-hidden aspect-[4/3]">
            {activeTile.type === "photo" ? (
              <Image
                src={product.imageSrc}
                alt={product.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
            ) : (
              <div
                className={`w-full h-full flex flex-col items-center justify-center p-8 text-center gap-4 ${
                  activeTile.type === "card-blue"
                    ? "bg-pail-blue text-light-on-primary"
                    : "bg-vanilla-cream text-ink-dark"
                }`}
              >
                <span
                  className={`inline-flex rounded-full px-4 py-1 font-label text-label-md ${
                    activeTile.type === "card-blue"
                      ? "bg-honey-gold text-ink-dark"
                      : "bg-pail-blue text-light-on-primary"
                  }`}
                >
                  {activeTile.label}
                </span>
                <p className="font-display text-headline-lg max-w-md text-balance">
                  {activeTile.caption}
                </p>
              </div>
            )}

            {isPerishable && (
              <span className="absolute top-4 left-4 inline-flex items-center rounded-full bg-meadow-green text-light-on-fresh px-3.5 py-1 font-label text-label-md">
                Fresh
              </span>
            )}
          </div>

          {/* 4 Thumbnails */}
          <div className="grid grid-cols-4 gap-3">
            {product.galleryTiles.map((tile, idx) => {
              const isSelected = activeTileIdx === idx;
              if (tile.type === "photo") {
                return (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => setActiveTileIdx(idx)}
                    className={`relative rounded-md overflow-hidden aspect-square bg-vanilla-cream ${
                      isSelected
                        ? "border-2 border-pail-blue"
                        : "border border-cream-border hover:border-pail-blue"
                    }`}
                  >
                    <Image
                      src={product.imageSrc}
                      alt={tile.label}
                      fill
                      sizes="140px"
                      className="object-cover"
                    />
                  </button>
                );
              }
              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => setActiveTileIdx(idx)}
                  className={`rounded-md flex items-center justify-center p-2 aspect-square text-center transition-colors ${
                    tile.type === "card-blue"
                      ? "bg-pail-blue text-light-on-primary hover:border-honey-gold"
                      : "bg-vanilla-cream text-ink-dark hover:border-pail-blue"
                  } ${
                    isSelected
                      ? "border-2 border-honey-gold ring-2 ring-pail-blue/30"
                      : "border border-cream-border"
                  }`}
                >
                  <span className="font-label text-sm sm:text-label-md">{tile.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-full bg-honey-gold text-ink-dark px-3.5 py-1 font-label text-label-md uppercase">
                {product.categoryUpper}
              </span>
              {isPerishable ? (
                <span className="inline-flex items-center rounded-full bg-card-surface border-2 border-honey-gold text-ink-dark px-3.5 py-1 font-label text-label-md">
                  Lahore only
                </span>
              ) : (
                <span className="inline-flex items-center rounded-full bg-meadow-green text-light-on-fresh px-3.5 py-1 font-label text-label-md">
                  Available in 4 cities
                </span>
              )}
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-ink-dark">
              {product.name}
            </h1>

            <p className="font-body text-body-lg text-ink-muted text-pretty">
              {product.description}
            </p>
          </div>

          {/* Style Toggle (Butter only: Unsalted / Lightly Salted) */}
          {product.option && (
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-lg text-ink-dark">
                {product.option.label}
              </span>
              <div
                className="flex flex-wrap gap-3"
                role="group"
                aria-label={`${product.name} style`}
              >
                {product.option.values.map((styleName) => {
                  const pressed = selectedStyle === styleName;
                  return (
                    <button
                      key={styleName}
                      type="button"
                      onClick={() => setSelectedStyle(styleName)}
                      aria-pressed={pressed}
                      className={`rounded-full border-2 border-pail-blue px-5 py-2 font-label text-label-md transition-colors ${
                        pressed
                          ? "bg-pail-blue text-light-on-primary"
                          : "bg-card-surface text-ink-dark hover:bg-vanilla-cream"
                      }`}
                    >
                      {styleName}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Size Chips */}
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-lg text-ink-dark">
              {product.sizeFieldLabel}
            </span>
            <div
              className="flex flex-wrap gap-3"
              role="group"
              aria-label={`${product.name} size`}
            >
              {sizePool.map((variant, idx) => {
                const pressed = selectedSizeIdx === idx;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedSizeIdx(idx)}
                    aria-pressed={pressed}
                    className={`rounded-full border-2 border-pail-blue px-5 py-2 font-label text-label-md transition-colors ${
                      pressed
                        ? "bg-pail-blue text-light-on-primary"
                        : "bg-card-surface text-ink-dark hover:bg-vanilla-cream"
                    }`}
                  >
                    {variant.size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 pt-1">
            <span className="font-display text-headline-lg text-ink-dark tabular-nums">
              {formatPKR(activeVariant?.priceRupees ?? 0)}
            </span>
            <span className="font-body text-body-md text-ink-muted">
              • Flat delivery fee PKR {siteConfig.deliveryFeeRupees}
            </span>
          </div>

          {/* Quantity Stepper + Add to Cart */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center rounded-full border-2 border-cream-border bg-card-surface px-2 py-1.5 gap-3">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-9 h-9 rounded-full bg-vanilla-cream text-ink-dark font-label text-label-lg hover:bg-honey-gold"
              >
                -
              </button>
              <span className="font-label text-label-lg text-ink-dark tabular-nums px-2">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-9 h-9 rounded-full bg-vanilla-cream text-ink-dark font-label text-label-lg hover:bg-honey-gold"
              >
                +
              </button>
            </div>

            <button
              type="button"
              disabled={!canOrderInSelectedCity}
              onClick={handleAdd}
              className="flex-1 min-w-[160px] sm:min-w-[220px] inline-flex items-center justify-center rounded-full bg-pail-blue text-light-on-primary px-6 sm:px-8 py-4 font-label text-label-lg hover:bg-deep-blue transition-colors disabled:cursor-not-allowed disabled:bg-vanilla-cream disabled:text-ink-muted disabled:border disabled:border-cream-border"
            >
              {canOrderInSelectedCity ? "Add to Cart" : "Lahore only"}
            </button>
          </div>

          {/* Infant Safety Notice (Honey products) */}
          {product.infantWarning && (
            <div
              role="note"
              className="bg-vanilla-cream border-2 border-honey-gold rounded-lg p-4 flex items-center gap-3"
            >
              <Info className="size-5 text-ink-dark shrink-0" aria-hidden="true" />
              <p className="font-label text-label-lg text-ink-dark">{product.infantWarning}</p>
            </div>
          )}

          {/* Check Your City Row */}
          <div className="bg-card-surface border border-cream-border rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <label
                htmlFor="city-check"
                className="font-label text-label-md text-ink-dark shrink-0"
              >
                Check your city:
              </label>
              <select
                id="city-check"
                value={cityCheck}
                onChange={(e) =>
                  setCityCheckState({ baseCity: city, selected: e.target.value })
                }
                className="rounded-full bg-vanilla-cream border border-cream-border text-ink-dark ps-4 pe-9 py-1.5 font-label text-label-md focus:outline-none focus:ring-2 focus:ring-pail-blue"
              >
                {supportedCities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {isDeliverableToCheckCity ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-meadow-green text-light-on-fresh px-4 py-1.5 font-label text-label-md">
                <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
                <span>Delivers to {cityCheck}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-honey-gold text-ink-dark px-4 py-1.5 font-label text-label-md">
                <Info className="size-4 shrink-0" aria-hidden="true" />
                <span>Not available in {cityCheck}</span>
              </span>
            )}
          </div>
        </div>
      </section>

      {/* BATCH DETAILS PANEL + MALAI APPROVED STICKER + ACCORDIONS */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 items-start">
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="bg-honey-tint border border-honey-gold rounded-lg p-6 sm:p-7 flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-headline-md text-ink-dark">Batch details</h2>
              <MalaiMiniBadge />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card-surface rounded-md p-4 border border-cream-border">
                <p className="font-body text-body-md text-ink-muted">{product.batchLabel}</p>
                <p className="font-label text-label-lg text-ink-dark tabular-nums">
                  {formatDate(product.batch.productionOrHarvestDate)}
                </p>
              </div>
              <div className="bg-card-surface rounded-md p-4 border border-cream-border">
                <p className="font-body text-body-md text-ink-muted">Batch code</p>
                <p className="font-label text-label-lg text-ink-dark tabular-nums">
                  {product.batch.batchCode}
                </p>
              </div>
              <div className="bg-card-surface rounded-md p-4 border border-cream-border">
                <p className="font-body text-body-md text-ink-muted">Shelf life</p>
                <p className="font-label text-label-lg text-ink-dark">{product.shelfLife}</p>
              </div>
              <div className="bg-card-surface rounded-md p-4 border border-cream-border">
                <p className="font-body text-body-md text-ink-muted">Storage</p>
                <p className="font-label text-label-lg text-ink-dark">
                  {product.storageShort}
                </p>
              </div>
              {product.extraBatchFields?.map((field) => (
                <div
                  key={field.label}
                  className="bg-card-surface rounded-md p-4 border border-cream-border"
                >
                  <p className="font-body text-body-md text-ink-muted">{field.label}</p>
                  <p className="font-label text-label-md text-ink-dark">{field.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Accordions */}
        <div className="lg:col-span-6 flex flex-col gap-3">
          {product.accordions.map((acc) => (
            <details
              key={acc.title}
              open={acc.defaultOpen}
              className="bg-card-surface border border-cream-border rounded-lg p-5"
            >
              <summary className="font-headline text-title-lg text-ink-dark cursor-pointer list-none flex items-center justify-between">
                <span>{acc.title}</span>
                <ChevronDown className="size-5 text-pail-blue" aria-hidden="true" />
              </summary>
              <p className="font-body text-body-md text-ink-muted pt-3">{acc.content}</p>
            </details>
          ))}
        </div>
      </section>

      {/* YOU MAY ALSO LIKE */}
      <section className="pb-24 md:pb-16">
        <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-ink-dark mb-6">
          You may also like
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch">
          {relatedProducts.map((rel) => {
            const relDefault = rel.variants[0];
            return (
              <Link
                key={rel.id}
                href={`/product/${rel.slug}`}
                className="text-left bg-card-surface border border-cream-border rounded-lg p-4 flex flex-col gap-3 shadow-sm hover:-translate-y-1 transition-transform"
              >
                <div className="relative bg-vanilla-cream rounded-md overflow-hidden aspect-[4/3] w-full">
                  <Image
                    src={rel.imageSrc}
                    alt={rel.imageAlt}
                    fill
                    sizes="(max-width: 640px) 50vw, 280px"
                    className="object-cover"
                  />
                </div>
                <h3 className="font-headline text-title-lg text-ink-dark">{rel.name}</h3>
                <span className="font-label text-label-lg text-pail-blue tabular-nums">
                  {formatPKR(relDefault?.priceRupees ?? 0)}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* MOBILE STICKY BOTTOM BAR */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-card-surface border-t border-cream-border px-4 py-3 flex items-center justify-between gap-4 shadow-md">
        <div className="flex flex-col">
          <span className="font-body text-sm text-ink-muted">
            {product.name} ({activeVariant?.size})
          </span>
          <span className="font-headline text-title-lg text-ink-dark tabular-nums">
            {formatPKR(activeVariant?.priceRupees ?? 0)}
          </span>
        </div>
        <button
          type="button"
          disabled={!canOrderInSelectedCity}
          onClick={handleAdd}
          className="rounded-full bg-pail-blue text-light-on-primary px-6 py-3 font-label text-label-lg disabled:cursor-not-allowed disabled:bg-vanilla-cream disabled:text-ink-muted disabled:border disabled:border-cream-border"
        >
          {canOrderInSelectedCity ? "Add to Cart" : "Lahore only"}
        </button>
      </div>
    </main>
  );
}
