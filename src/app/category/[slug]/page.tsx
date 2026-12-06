import { Suspense } from "react";
import { notFound } from "next/navigation";
import ShopCatalogView from "@/components/product/ShopCatalogView";
import { mockCategories } from "@/data/mock";
import { getCatalogProducts } from "@/lib/queries/catalog";

export const instant = false;

export function generateStaticParams() {
  return mockCategories.map((category) => ({ slug: category.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = mockCategories.find((item) => item.slug === slug);
  if (!category) notFound();
  const products = await getCatalogProducts();

  return (
    <Suspense
      fallback={
        <main className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12 py-12">
          <div className="h-32 rounded-xl bg-vanilla-cream animate-pulse" />
        </main>
      }
    >
      <ShopCatalogView
        products={products}
        activeCategory={category.slug}
        heading={category.name}
        subtitle={category.description}
      />
    </Suspense>
  );
}
