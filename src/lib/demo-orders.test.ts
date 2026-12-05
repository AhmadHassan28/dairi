import { describe, expect, it } from "vitest";
import { findDemoOrder, normalizePhone } from "./demo-orders";
import type { Order } from "@/types/order";

const demoOrder: Order = {
  id: "DEMO-ABC123",
  orderNumber: "DEMO-ABC123",
  customerName: "Demo Customer",
  phone: "+92 300 1234567",
  address: { city: "Lahore", areaOrSector: "Sample area", street: "Sample road", houseNumber: "Demo 1", phone: "+92 300 1234567" },
  items: [],
  paymentMethod: "cod",
  status: "confirmed",
  subtotalRupees: 1000,
  deliveryFeeRupees: 300,
  totalRupees: 1300,
  createdAt: "2026-12-05T10:00:00.000Z",
};

describe("demo order lookup", () => {
  it("normalizes local and +92 phone formats", () => {
    expect(normalizePhone("+92 300 1234567")).toBe("03001234567");
    expect(findDemoOrder([demoOrder], " demo-abc123 ", "0300-1234567")).toEqual(demoOrder);
  });

  it("requires both the correct order reference and phone", () => {
    expect(findDemoOrder([demoOrder], "DEMO-ABC123", "0300 0000000")).toBeUndefined();
    expect(findDemoOrder([demoOrder], "UNKNOWN", demoOrder.phone)).toBeUndefined();
  });
});
