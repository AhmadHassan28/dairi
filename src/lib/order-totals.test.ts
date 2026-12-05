import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site";
import { mockProducts } from "@/data/mock";
import { getCartSubtotal, getOrderTotal } from "./order-totals";

describe("order totals", () => {
  it("uses the configured flat PKR delivery fee for every order", () => {
    expect(siteConfig.deliveryFeeRupees).toBe(300);
    expect(getOrderTotal(1250)).toBe(1550);
    expect(getOrderTotal(0)).toBe(300);
  });

  it("calculates line prices from the catalogue, not the cart snapshot", () => {
    const cream = mockProducts.find((product) => product.id === "fresh-cream")?.variants[0];
    expect(cream).toBeDefined();
    expect(getCartSubtotal([{ productId: "fresh-cream", variantId: cream!.id, productName: "untrusted", size: cream!.size, unitPriceRupees: 1, fulfillmentZone: "lahore_cold_chain", quantity: 2 }])).toBe(840);
  });
});
