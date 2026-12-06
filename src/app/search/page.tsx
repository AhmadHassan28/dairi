import { Suspense } from "react";
import ShopCatalogView from "@/components/product/ShopCatalogView";
import { getCatalogProducts } from "@/lib/queries/catalog";

export default async function SearchPage() {
  const products = await getCatalogProducts();
  return (
    <Suspense
      fallback={
        <main className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12 py-12">
          <div className="h-32 rounded-xl bg-vanilla-cream animate-pulse" />
        </main>
      }
    >
      <ShopCatalogView products={products} />
    </Suspense>
  );
}
