import type { ProductVariant } from "./product";

export interface CartItem {
  productId: string;
  variantId: string;
  productName: string;
  size: ProductVariant["size"];
  optionValue?: string;
  unitPriceRupees: number;
  fulfillmentZone: "lahore_cold_chain" | "nationwide";
  quantity: number;
}
