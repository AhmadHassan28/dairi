import { notFound } from "next/navigation";

import ProductGrid from "@/components/product/ProductGrid";
import { mockCategories, mockProducts } from "@/data/mock";
import type { ProductCategorySlug } from "@/types/product";

export const instant = false;

export function generateStaticParams() {
  return mockCategories.map((category) => ({ slug: category.slug }));
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = mockCategories.find((item) => item.slug === slug);
  if (!category) notFound();
  const products = mockProducts.filter((product) => product.category === category.slug as ProductCategorySlug);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-olive">Shop by category</p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-pail-blue">{category.name}</h1>
        <p className="mt-4 text-base leading-7 text-ink-muted">{category.description}</p>
      </div>
      <div className="mt-10"><ProductGrid products={products} /></div>
    </section>
  );
}

