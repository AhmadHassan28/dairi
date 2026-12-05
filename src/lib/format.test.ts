import { describe, expect, it } from "vitest";
import { formatPKR } from "./format";

describe("formatPKR", () => {
  it("formats integer rupees with the Dairi currency style", () => {
    expect(formatPKR(1250)).toBe("PKR 1,250");
  });

  it("rejects decimal or negative amounts", () => {
    expect(() => formatPKR(12.5)).toThrow();
    expect(() => formatPKR(-1)).toThrow();
  });
});
