"use client";

import Button from "@/components/ui/Button";
import { useStoreUi } from "@/components/layout/StoreUiProvider";
import { useCartStore } from "@/store/cart";
import type { Product } from "@/types/product";

type AddToCartButtonProps = {
  disabled?: boolean;
  label?: string;
  product?: Product;
  variantId?: string;
};

export default function AddToCartButton({
  disabled = false,
  label = "Add to cart",
  product,
  variantId,
}: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem);
  const { setCartDrawerOpen } = useStoreUi();
  const variant =
    product?.variants.find((item) => item.id === variantId) ?? product?.variants[0];

  function handleAdd() {
    if (!product || !variant) return;
    addItem({
      productId: product.id,
      variantId: variant.id,
      productName: product.name,
      size: variant.size,
      optionValue: variant.optionValue,
      unitPriceRupees: variant.priceRupees,
      fulfillmentZone: product.fulfillmentZone,
    });
    setCartDrawerOpen(true);
  }

  return (
    <Button
      type="button"
      disabled={disabled}
      onClick={handleAdd}
      className="w-full rounded-full"
    >
      {label}
    </Button>
  );
}
