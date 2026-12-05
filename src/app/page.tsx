import { BatchProof } from "@/components/home/BatchProof";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { ColdChainStrip } from "@/components/home/ColdChainStrip";
import { Hero } from "@/components/home/Hero";
import { ProductRail } from "@/components/home/ProductRail";
import { WhatsAppBanner } from "@/components/home/WhatsAppBanner";
import { mockProducts } from "@/data/mock";

export default function HomePage() {
  const lahoreProducts = mockProducts.filter((product) => product.fulfillmentZone === "lahore_cold_chain");
  const nationwideProducts = mockProducts.filter((product) => product.fulfillmentZone === "nationwide");

  return (
    <>
      <Hero />
      <CategoryGrid />
      <ProductRail title="Lahore Fresh Today" products={lahoreProducts} tone="vanilla" />
      <ProductRail title="Nationwide Favourites" products={nationwideProducts} />
      <ColdChainStrip />
      <BatchProof />
      <WhatsAppBanner />
    </>
  );
}
