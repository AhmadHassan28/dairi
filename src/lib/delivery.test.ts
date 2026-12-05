import { describe, expect, it } from "vitest";
import { canShipToCity, getBlockedItems, normalizeSupportedCity } from "./delivery";
import type { CartItem } from "@/types/cart";

const item = (fulfillmentZone: CartItem["fulfillmentZone"]): CartItem => ({
  productId: "sample",
  variantId: "sample-variant",
  productName: "Sample",
  size: "500g",
  unitPriceRupees: 1,
  fulfillmentZone,
  quantity: 1,
});

describe("delivery eligibility", () => {
  it("blocks cream in Islamabad and keeps the cart guardrail accurate", () => {
    const cream = item("lahore_cold_chain");
    expect(canShipToCity(cream, "Islamabad")).toBe(false);
    expect(getBlockedItems([cream], "Islamabad")).toEqual([cream]);
  });

  it.each(["Pure Desi Ghee", "Sidr Honey", "Wildflower Honey"])("allows %s in all supported cities", () => {
    for (const city of ["Lahore", "Islamabad", "Rawalpindi", "Karachi"]) {
      expect(canShipToCity(item("nationwide"), city)).toBe(true);
    }
  });

  it("rejects cities outside the supported list for both zones", () => {
    expect(canShipToCity(item("nationwide"), "Peshawar")).toBe(false);
    expect(canShipToCity(item("lahore_cold_chain"), "Peshawar")).toBe(false);
  });

  it("normalizes surrounding whitespace and city-name casing", () => {
    expect(normalizeSupportedCity("  lAhOrE ")).toBe("Lahore");
    expect(canShipToCity(item("lahore_cold_chain"), "  lAhOrE ")).toBe(true);
    expect(canShipToCity(item("nationwide"), " iSlAmAbAd ")).toBe(true);
  });
});
