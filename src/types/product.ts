export type FulfillmentZone = "lahore_cold_chain" | "nationwide";
export type ProductCategorySlug = "fresh-cream" | "artisan-butter" | "desi-ghee" | "raw-honey";
export type ProductSize = "250g" | "500g" | "1kg";

export interface ProductVariant {
  id: string;
  productId: string;
  size: ProductSize;
  priceRupees: number;
  available: boolean;
  optionValue?: string;
}

export interface Batch {
  id: string;
  productId: string;
  productionOrHarvestDate: string;
  batchCode: string;
  expiresAt: string;
  storageNote: string;
  stockUnits: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategorySlug;
  description: string;
  fulfillmentZone: FulfillmentZone;
  imageSrc: string;
  imageAlt: string;
  variants: ProductVariant[];
  option?: { label: string; values: string[] };
  batch: Batch;
  ingredients: string;
  originOrProcessNote: string;
  infantWarning?: string;
}

export interface Category {
  slug: ProductCategorySlug;
  name: string;
  description: string;
  imageSrc: string;
}

export function isPerishable(product: Pick<Product, "fulfillmentZone">): boolean {
  return product.fulfillmentZone === "lahore_cold_chain";
}
