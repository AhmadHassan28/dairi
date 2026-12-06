import { describe, expect, it } from "vitest";
import { addressSchema, normalizePakistanPhone } from "./address";

describe("Pakistan phone normalization", () => {
  it.each(["03001234567", "0300 1234567", "+923001234567", "+92 300 1234567", "0092 300 1234567"])("accepts %s", (value) => {
    expect(normalizePakistanPhone(value)).toBe("+92 300 1234567");
  });

  it("normalizes the address schema result for checkout and storage", () => {
    const result = addressSchema.safeParse({ city: "Lahore", areaOrSector: "Gulberg", street: "Main Road", houseNumber: "1", phone: "0300 1234567" });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.phone).toBe("+92 300 1234567");
  });

  it("rejects non-mobile or incomplete values", () => {
    expect(normalizePakistanPhone("042 1234567")).toBeNull();
    expect(normalizePakistanPhone("0300 123456")).toBeNull();
  });
});
