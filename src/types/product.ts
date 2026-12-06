export type FulfillmentZone = "lahore_cold_chain" | "nationwide";
export type ProductCategorySlug = "fresh-cream" | "artisan-butter" | "desi-ghee" | "raw-honey";
export type ProductSize = "250g" | "500g" | "1kg";

export interface ProductVariant {
  id: string;
  /** Supabase variant UUID used by the server when creating an order. */
  databaseId?: string;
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

export interface ProductGalleryTile {
  id: string;
  label: string;
  type: "photo" | "card-light" | "card-blue";
  caption: string;
}

export interface ProductAccordion {
  title: string;
  content: string;
  defaultOpen?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategorySlug;
  categoryLabel: string;
  categoryUpper: string;
  description: string;
  shortTagline: string;
  fulfillmentZone: FulfillmentZone;
  imageSrc: string;
  imageAlt: string;
  variants: ProductVariant[];
  option?: { label: string; values: string[] };
  batch: Batch;
  batchLabel: string;
  shelfLife: string;
  storageShort: string;
  sizeFieldLabel: string;
  ingredients: string;
  originOrProcessNote: string;
  infantWarning?: string;
  extraBatchFields?: { label: string; value: string }[];
  galleryTiles: ProductGalleryTile[];
  accordions: ProductAccordion[];
  malaiQuote: string;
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
