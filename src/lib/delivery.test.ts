import { describe, expect, it } from "vitest";
import { getBlockedItems } from "./delivery";
import type { CartItem } from "../types/cart";

const cream: CartItem = {
  productId: "cream-house",
  variantId: "cream-250",
  productName: "Fresh Dairy Cream",
  size: "250g",
  unitPriceRupees: 420,
  fulfillmentZone: "lahore_cold_chain",
  quantity: 1,
};

const ghee: CartItem = {
  productId: "ghee-classic",
  variantId: "ghee-classic-500",
  productName: "Desi Ghee",
  size: "500g",
  unitPriceRupees: 1850,
  fulfillmentZone: "nationwide",
  quantity: 1,
};

describe("getBlockedItems", () => {
  it("blocks Lahore cold-chain items outside Lahore but keeps nationwide items", () => {
    expect(getBlockedItems([cream, ghee], "Islamabad")).toEqual([cream]);
    expect(getBlockedItems([cream, ghee], "Lahore")).toEqual([]);
  });
});
