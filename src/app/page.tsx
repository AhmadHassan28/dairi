import { CategoryGrid } from "@/components/home/CategoryGrid";
import { ColdChainStrip } from "@/components/home/ColdChainStrip";
import { Hero } from "@/components/home/Hero";
import { ProductRail } from "@/components/home/ProductRail";
import { WhatsAppBanner } from "@/components/home/WhatsAppBanner";
import { getCatalogProducts } from "@/lib/queries/catalog";

export default async function HomePage() {
  const products = await getCatalogProducts();
  const lahoreProducts = products.filter(
    (product) => product.fulfillmentZone === "lahore_cold_chain",
  );
  const nationwideProducts = products.filter(
    (product) => product.fulfillmentZone === "nationwide",
  );

  return (
    <main id="top" className="overflow-x-clip">
      <Hero />
      <CategoryGrid />
      <ProductRail title="Lahore Fresh Today" products={lahoreProducts} tone="vanilla" />
      <ProductRail title="Pantry Favourites" products={nationwideProducts} />
      <ColdChainStrip />
      <WhatsAppBanner />
    </main>
  );
}
