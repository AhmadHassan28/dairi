import ProductGrid from "@/components/product/ProductGrid";
import { mockProducts } from "@/data/mock";

export default function SearchPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-olive">Dairi pantry</p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-pail-blue">Shop all</h1>
        <p className="mt-4 text-base leading-7 text-ink-muted">Browse fresh dairy for Lahore and pantry favourites available in four supported cities.</p>
      </div>
      <div className="mt-10"><ProductGrid products={mockProducts} /></div>
    </section>
  );
}

