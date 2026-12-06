import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/product/ProductDetailClient";
import { mockProducts } from "@/data/mock";
import { getCatalogProduct, getCatalogProducts } from "@/lib/queries/catalog";
import { siteConfig } from "@/config/site";

export const instant = false;

export function generateStaticParams() {
  return mockProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getCatalogProduct(slug);
  if (!product) return { title: "Product not found | Dairi" };
  return {
    title: `${product.name} | Dairi`,
    description: product.description,
    openGraph: {
      title: `${product.name} | Dairi`,
      description: product.description,
      images: [product.imageSrc],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getCatalogProduct(slug);
  if (!product) notFound();
  const relatedProducts = (await getCatalogProducts())
    .filter((candidate) => candidate.id !== product.id)
    .slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: [product.imageSrc],
    brand: { "@type": "Brand", name: "Dairi" },
    offers: product.variants.map((variant) => ({
      "@type": "Offer",
      priceCurrency: "PKR",
      price: variant.priceRupees,
      availability: variant.available
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: new URL(`/product/${product.slug}`, siteConfig.siteUrl).toString(),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductDetailClient product={product} relatedProducts={relatedProducts} />
    </>
  );
}
