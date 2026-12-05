import { Suspense } from "react";
import ShopCatalogView from "@/components/product/ShopCatalogView";

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <main className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12 py-12">
          <div className="h-32 rounded-xl bg-vanilla-cream animate-pulse" />
        </main>
      }
    >
      <ShopCatalogView />
    </Suspense>
  );
}
