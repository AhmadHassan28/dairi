import Image from "next/image";

import type { Product } from "@/types/product";

export default function ProductGallery({ product }: { product: Product }) {
  return (
    <div className="relative aspect-square overflow-hidden rounded-3xl bg-surface shadow-soft">
      <Image src={product.imageSrc} alt={product.imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
    </div>
  );
}
