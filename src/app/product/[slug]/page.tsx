import type { Metadata } from "next";
import { notFound } from "next/navigation";

import BatchInfoPanel from "@/components/product/BatchInfoPanel";
import InfantWarning from "@/components/product/InfantWarning";
import ProductGallery from "@/components/product/ProductGallery";
import ProductPurchasePanel from "@/components/product/ProductPurchasePanel";
import { mockProducts } from "@/data/mock";

export const instant = false;

export function generateStaticParams() {
  return mockProducts.map((product) => ({ slug: product.slug }));
}

function getProduct(slug: string) {
  return mockProducts.find((product) => product.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found | Dairi" };
  return { title: `${product.name} | Dairi`, description: product.description, openGraph: { title: `${product.name} | Dairi`, description: product.description, images: [product.imageSrc] } };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const jsonLd = { "@context": "https://schema.org", "@type": "Product", name: product.name, description: product.description, image: [product.imageSrc], brand: { "@type": "Brand", name: "Dairi" }, offers: product.variants.map((variant) => ({ "@type": "Offer", priceCurrency: "PKR", price: variant.priceRupees, availability: variant.available ? "https://schema.org/InStock" : "https://schema.org/OutOfStock", url: `/product/${product.slug}` })) };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
          <ProductGallery product={product} />
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-olive">{product.category.replaceAll("-", " ")}</p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-pail-blue sm:text-5xl">{product.name}</h1>
            <p className="mt-5 text-base leading-7 text-ink-muted">{product.description}</p>
            <div className="mt-8"><ProductPurchasePanel product={product} /></div>
          </div>
        </div>
        <div className="mt-10 grid gap-6 lg:mt-16 lg:grid-cols-[1.3fr_.7fr]">
          <BatchInfoPanel batch={product.batch} />
          {product.infantWarning ? <InfantWarning text={product.infantWarning} /> : <div className="rounded-2xl border border-border bg-surface p-5"><h2 className="font-display text-2xl font-semibold text-pail-blue">Good to know</h2><p className="mt-3 leading-7 text-ink-muted">Please follow the storage guidance shown above and on the product label.</p></div>}
        </div>
      </section>
    </>
  );
}
