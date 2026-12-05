"use client";

import { useMemo, useState } from "react";

import ProductCard from "@/components/product/ProductCard";
import Skeleton from "@/components/ui/Skeleton";
import type { Product } from "@/types/product";

type SortOption = "featured" | "price-asc" | "price-desc" | "newest";

export default function ProductGrid({ products, loading = false }: { products: Product[]; loading?: boolean }) {
  const [sort, setSort] = useState<SortOption>("featured");
  const sortedProducts = useMemo(() => [...products].sort((a, b) => {
    if (sort === "price-asc") return a.variants[0].priceRupees - b.variants[0].priceRupees;
    if (sort === "price-desc") return b.variants[0].priceRupees - a.variants[0].priceRupees;
    if (sort === "newest") return b.batch.productionOrHarvestDate.localeCompare(a.batch.productionOrHarvestDate);
    return 0;
  }), [products, sort]);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <p className="text-sm text-ink-muted">{products.length} {products.length === 1 ? "product" : "products"}</p>
        <label className="flex items-center gap-2 text-sm font-medium text-ink">
          <span className="sr-only">Sort products</span>
          <select value={sort} onChange={(event) => setSort(event.target.value as SortOption)} className="min-h-11 rounded-xl border border-border bg-surface px-3 text-sm outline-none focus-visible:border-pail-blue focus-visible:ring-2 focus-visible:ring-honey-gold">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="newest">Newest batch</option>
          </select>
        </label>
      </div>
      {loading ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">{[1, 2, 3, 4].map((item) => <Skeleton key={item} className="aspect-[4/5]" />)}</div>
      ) : sortedProducts.length === 0 ? (
        <div className="rounded-2xl border border-border bg-vanilla-cream px-6 py-12 text-center"><h2 className="font-display text-2xl font-semibold text-pail-blue">Nothing here just yet</h2><p className="mt-2 text-ink-muted">Try another category or browse everything Dairi has to offer.</p></div>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">{sortedProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      )}
    </div>
  );
}
