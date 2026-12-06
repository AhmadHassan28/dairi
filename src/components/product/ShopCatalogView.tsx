"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { MalaiMagnifyingGlassSvg } from "@/components/brand/MalaiIllustrations";
import { useStoreUi } from "@/components/layout/StoreUiProvider";
import { useCity } from "@/hooks/useCity";
import { canShipToCity } from "@/lib/delivery";
import { formatDate, formatPKR } from "@/lib/format";
import { useCartStore } from "@/store/cart";
import type { Product, ProductCategorySlug } from "@/types/product";

type SortOption = "featured" | "low-high" | "high-low";

const FILTER_TABS: { label: string; slug: "all" | ProductCategorySlug; href: string }[] = [
  { label: "All products", slug: "all", href: "/search" },
  { label: "Fresh Cream", slug: "fresh-cream", href: "/category/fresh-cream" },
  { label: "Artisan Butter", slug: "artisan-butter", href: "/category/artisan-butter" },
  { label: "Desi Ghee", slug: "desi-ghee", href: "/category/desi-ghee" },
  { label: "Raw Honey", slug: "raw-honey", href: "/category/raw-honey" },
];

export default function ShopCatalogView({
  products,
  activeCategory = "all",
  heading = "Shop all",
  subtitle = "Paanch farm-to-door essentials—fresh cream & butter in Lahore, ghee & honey across 4 cities.",
}: {
  products: Product[];
  activeCategory?: "all" | ProductCategorySlug;
  heading?: string;
  subtitle?: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") ?? "";
  const [searchQuery, setSearchQuery] = useState(initialQ);
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const { city } = useCity();
  const addItem = useCartStore((state) => state.addItem);
  const { setCartDrawerOpen } = useStoreUi();

  const [selectedSizes, setSelectedSizes] = useState<Record<string, number>>(() => ({
    "fresh-cream": 0,
    butter: 0,
    "desi-ghee": 0,
    "sidr-honey": 1,
    "wildflower-honey": 1,
  }));

  const selectSize = (productId: string, idx: number) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: idx }));
  };

  const getProductSizePool = (product: Product) =>
    product.option
      ? product.variants.filter((v) => v.optionValue === product.option!.values[0])
      : product.variants;

  const filteredProducts = useMemo(() => {
    const getActivePrice = (product: Product) => {
      const pool = product.option
        ? product.variants.filter((v) => v.optionValue === product.option!.values[0])
        : product.variants;
      const idx = selectedSizes[product.id] ?? 0;
      return (pool[idx] ?? pool[0])?.priceRupees ?? 0;
    };

    const q = searchQuery.trim().toLowerCase();
    let list = products.filter((p) => {
      const catMatch = activeCategory === "all" || p.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.shortTagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    });

    if (sortBy === "low-high") {
      list = [...list].sort((a, b) => getActivePrice(a) - getActivePrice(b));
    } else if (sortBy === "high-low") {
      list = [...list].sort((a, b) => getActivePrice(b) - getActivePrice(a));
    }
    return list;
  }, [activeCategory, products, searchQuery, sortBy, selectedSizes]);

  const handleCardAdd = (product: Product) => {
    const pool = getProductSizePool(product);
    const idx = selectedSizes[product.id] ?? 0;
    const variant = pool[idx] ?? pool[0];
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

  const butterProduct = products.find((p) => p.id === "butter");
  if (!butterProduct) return null;
  const butterPool = getProductSizePool(butterProduct);
  const butterIdx = selectedSizes["butter"] ?? 0;
  const butterVariant = butterPool[butterIdx] ?? butterPool[0];
  const butterCanOrder = canShipToCity(butterProduct, city);

  return (
    <main id="top">
      {/* BLOB HEADER PANEL */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12 pt-6 pb-5">
        <div className="relative bg-pail-blue text-light-on-primary rounded-xl px-6 sm:px-10 py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div
            className="hidden md:block absolute -left-1 top-1/2 -translate-y-1/2 w-4 h-7 bg-canvas-bg rounded-r-full"
            aria-hidden="true"
          />
          <div
            className="hidden md:block absolute -right-1 top-1/2 -translate-y-1/2 w-4 h-7 bg-canvas-bg rounded-l-full"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-1.5">
            <span className="inline-flex self-start items-center rounded-full bg-honey-gold text-ink-dark px-3.5 py-1 font-label text-label-md">
              DAIRI PANTRY
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary tracking-tight">
              {heading}
            </h1>
            <p className="font-body text-body-md text-vanilla-cream">{subtitle}</p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="font-display text-display-lg-mobile sm:text-display-lg text-honey-gold tabular-nums">
              {String(filteredProducts.length).padStart(2, "0")}
            </span>
            <span className="font-label text-label-md text-vanilla-cream">
              Small-batch
              <br />
              staples
            </span>
          </div>
        </div>
      </section>

      {/* FILTER CHIPS, MOBILE SEARCH, TOOLBAR & PRODUCT GRID */}
      <section id="shop-all-grid" className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12 pb-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5">
          <nav
            className="flex flex-wrap items-center gap-2"
            aria-label="Filter by category"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeCategory === tab.slug;
              return (
                <Link
                  key={tab.slug}
                  href={tab.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-4 py-2 font-label text-sm sm:text-label-md transition-colors whitespace-nowrap ${
                    active
                      ? "bg-pail-blue text-light-on-primary"
                      : "bg-card-surface border border-cream-border text-ink-dark hover:bg-vanilla-cream"
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Search Box */}
          <div className="md:hidden relative w-full">
            <Search
              className="size-4 absolute start-3.5 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cream, butter, ghee, honey..."
              aria-label="Search products"
              className="w-full rounded-full bg-card-surface text-ink-dark placeholder:text-ink-muted border border-cream-border ps-10 pe-4 py-2 font-body text-body-md focus:outline-none focus:ring-2 focus:ring-pail-blue"
            />
          </div>
        </div>

        {/* Count + Sort Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5">
          <div className="flex items-center gap-3">
            <p className="font-label text-label-lg text-ink-dark tabular-nums">
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
            </p>
            {searchQuery.trim() && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  router.replace(
                    activeCategory === "all" ? "/search" : `/category/${activeCategory}`,
                  );
                }}
                className="inline-flex items-center gap-1 rounded-full bg-vanilla-cream border border-cream-border px-3 py-1 font-label text-sm text-ink-dark hover:bg-honey-gold"
              >
                <span>“{searchQuery}”</span>
                <X className="size-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="sort-select" className="font-label text-label-md text-ink-muted">
              Sort by
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-full bg-card-surface border border-cream-border text-ink-dark ps-4 pe-10 py-2 font-label text-label-md focus:outline-none focus:ring-2 focus:ring-pail-blue"
            >
              <option value="featured">Featured</option>
              <option value="low-high">Price: low to high</option>
              <option value="high-low">Price: high to low</option>
            </select>
          </div>
        </div>

        {/* City warning banner when non-Lahore city is active */}
        {city !== "Lahore" && (
          <div className="mb-6 bg-vanilla-cream border border-honey-gold rounded-lg px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <p className="font-body text-body-md text-ink-dark">
              <strong>Delivering to {city}:</strong> Pure Desi Ghee, Sidr Honey, and Wildflower
              Honey ship to {city}. Fresh Cream and Butter are Lahore only.
            </p>
          </div>
        )}

        {/* Product Grid OR Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="bg-card-surface border border-cream-border rounded-xl p-8 sm:p-12 flex flex-col items-center text-center gap-5 shadow-sm max-w-2xl mx-auto my-8">
            <div
              className="w-44 h-44 flex items-center justify-center"
              aria-label="Malai the calf holding a magnifying glass"
            >
              <MalaiMagnifyingGlassSvg />
            </div>

            <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-ink-dark">
              Arrey, kuch nahi mila!
            </h2>
            <p className="font-body text-body-lg text-ink-muted max-w-md text-pretty">
              Malai checked the whole pantry and couldn&apos;t find a match for that search.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                router.push("/search");
              }}
              className="inline-flex items-center justify-center rounded-full bg-honey-gold text-ink-dark px-8 py-3.5 font-label text-label-lg hover:scale-[1.02] transition-transform"
            >
              Back to all products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch">
            {filteredProducts.map((product) => {
              const sizePool = getProductSizePool(product);
              const activeIdx = selectedSizes[product.id] ?? 0;
              const activeVariant = sizePool[activeIdx] ?? sizePool[0];
              const isPerishable = product.fulfillmentZone === "lahore_cold_chain";
              const canOrder = canShipToCity(product, city);

              return (
                <article
                  key={product.id}
                  className="bg-card-surface border border-cream-border rounded-lg p-3.5 sm:p-4 flex flex-col justify-between gap-3 shadow-sm"
                >
                  <div className="flex flex-col gap-2.5">
                    <Link
                      href={`/product/${product.slug}`}
                      className="relative bg-vanilla-cream rounded-md overflow-hidden aspect-[4/3] w-full text-left group block"
                    >
                      <Image
                        src={product.imageSrc}
                        alt={product.imageAlt}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 280px"
                        className="object-cover group-hover:scale-[1.02] transition-transform"
                      />
                      {isPerishable && (
                        <span className="absolute top-2.5 left-2.5 inline-flex items-center rounded-full bg-meadow-green text-light-on-fresh px-3 py-0.5 font-label text-sm sm:text-label-md">
                          Fresh
                        </span>
                      )}
                    </Link>

                    <Link
                      href={`/product/${product.slug}`}
                      className="font-headline text-lg sm:text-title-lg text-ink-dark hover:text-pail-blue text-left"
                    >
                      {product.name}
                    </Link>

                    <div className="flex items-center gap-2">
                      {isPerishable ? (
                        <span className="inline-flex items-center rounded-full bg-card-surface border-2 border-honey-gold text-ink-dark px-2.5 sm:px-3 py-0.5 font-label text-sm sm:text-label-md">
                          Lahore only
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-full bg-meadow-green text-light-on-fresh px-2.5 sm:px-3 py-0.5 font-label text-sm sm:text-label-md">
                          Available in 4 cities
                        </span>
                      )}
                    </div>

                    <p className="font-body text-sm sm:text-body-md text-ink-muted">
                      Batch: {formatDate(product.batch.productionOrHarvestDate)}
                    </p>

                    <div
                      className="flex flex-wrap gap-1.5 sm:gap-2"
                      role="group"
                      aria-label={`${product.name} size`}
                    >
                      {sizePool.map((variant, idx) => {
                        const pressed = activeIdx === idx;
                        return (
                          <button
                            key={variant.id}
                            type="button"
                            onClick={() => selectSize(product.id, idx)}
                            aria-pressed={pressed}
                            className={`rounded-full px-3 py-1 font-label text-sm sm:text-label-md border-2 border-pail-blue transition-colors ${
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

                  <footer className="flex flex-col gap-2.5 pt-2 border-t border-cream-border">
                    <span className="font-headline text-title-lg text-ink-dark tabular-nums">
                      {formatPKR(activeVariant?.priceRupees ?? 0)}
                    </span>
                    <button
                      type="button"
                      disabled={!canOrder}
                      onClick={() => handleCardAdd(product)}
                      className="w-full inline-flex items-center justify-center rounded-full bg-pail-blue text-light-on-primary px-4 sm:px-5 py-2.5 font-label text-sm sm:text-label-lg hover:bg-deep-blue transition-colors disabled:cursor-not-allowed disabled:bg-vanilla-cream disabled:text-ink-muted disabled:border disabled:border-cream-border"
                    >
                      {canOrder ? "Add to Cart" : "Lahore only"}
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* ARTISAN BUTTER CATEGORY SPOTLIGHT */}
      {(activeCategory === "all" || activeCategory === "artisan-butter") &&
        !searchQuery.trim() && (
          <section
            id="butter-variant"
            className="w-full bg-vanilla-cream border-y border-cream-border py-14 sm:py-16"
          >
            <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12">
              <div className="relative bg-deep-blue text-light-on-primary rounded-xl px-6 sm:px-8 py-6 mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div
                  className="hidden md:block absolute -left-1 top-1/2 -translate-y-1/2 w-4 h-7 bg-vanilla-cream rounded-r-full"
                  aria-hidden="true"
                />
                <div
                  className="hidden md:block absolute -right-1 top-1/2 -translate-y-1/2 w-4 h-7 bg-vanilla-cream rounded-l-full"
                  aria-hidden="true"
                />

                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-honey-gold uppercase">
                    CATEGORY VIEW • DAIRI PANTRY
                  </span>
                  <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-on-primary">
                    Artisan Butter
                  </h2>
                  <p className="font-body text-body-md text-vanilla-cream">
                    Makkhan lagao, zindagi banao—churned fresh for Lahore breakfast tables.
                  </p>
                </div>
                <span className="font-label text-label-lg text-honey-gold tabular-nums">
                  1 product
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <article className="bg-card-surface border border-cream-border rounded-lg p-4 flex flex-col justify-between gap-3 shadow-sm">
                  <div className="flex flex-col gap-2.5">
                    <Link
                      href={`/product/${butterProduct.slug}`}
                      className="relative bg-vanilla-cream rounded-md overflow-hidden aspect-[4/3] w-full text-left block"
                    >
                      <Image
                        src={butterProduct.imageSrc}
                        alt={butterProduct.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, 300px"
                        className="object-cover"
                      />
                      <span className="absolute top-2.5 left-2.5 inline-flex items-center rounded-full bg-meadow-green text-light-on-fresh px-3 py-0.5 font-label text-label-md">
                        Fresh
                      </span>
                    </Link>

                    <Link
                      href={`/product/${butterProduct.slug}`}
                      className="font-headline text-title-lg text-ink-dark hover:text-pail-blue text-left"
                    >
                      {butterProduct.name}
                    </Link>
                    <p className="font-label text-label-md text-pail-blue">
                      Unsalted / Lightly Salted
                    </p>

                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center rounded-full bg-card-surface border-2 border-honey-gold text-ink-dark px-3 py-0.5 font-label text-label-md">
                        Lahore only
                      </span>
                    </div>

                    <p className="font-body text-body-md text-ink-muted">
                      Batch: {formatDate(butterProduct.batch.productionOrHarvestDate)}
                    </p>

                    <div
                      className="flex flex-wrap gap-2"
                      role="group"
                      aria-label="Artisan Butter size"
                    >
                      {butterPool.map((variant, idx) => {
                        const pressed = butterIdx === idx;
                        return (
                          <button
                            key={variant.id}
                            type="button"
                            onClick={() => selectSize("butter", idx)}
                            aria-pressed={pressed}
                            className={`rounded-full px-3.5 py-1 font-label text-label-md border-2 border-pail-blue transition-colors ${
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

                  <footer className="flex flex-col gap-2.5 pt-2 border-t border-cream-border">
                    <span className="font-headline text-title-lg text-ink-dark tabular-nums">
                      {formatPKR(butterVariant?.priceRupees ?? 0)}
                    </span>
                    <button
                      type="button"
                      disabled={!butterCanOrder}
                      onClick={() => handleCardAdd(butterProduct)}
                      className="w-full inline-flex items-center justify-center rounded-full bg-pail-blue text-light-on-primary px-5 py-2.5 font-label text-label-lg hover:bg-deep-blue transition-colors disabled:cursor-not-allowed disabled:bg-vanilla-cream disabled:text-ink-muted disabled:border disabled:border-cream-border"
                    >
                      {butterCanOrder ? "Add to Cart" : "Lahore only"}
                    </button>
                  </footer>
                </article>
              </div>
            </div>
          </section>
        )}
    </main>
  );
}
