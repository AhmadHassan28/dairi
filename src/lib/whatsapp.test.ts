import { afterEach, describe, expect, it } from "vitest";
import { createWhatsAppLink } from "@/lib/whatsapp";

const original = process.env.NEXT_PUBLIC_DAIRY_WHATSAPP;

afterEach(() => {
  if (original === undefined) delete process.env.NEXT_PUBLIC_DAIRY_WHATSAPP;
  else process.env.NEXT_PUBLIC_DAIRY_WHATSAPP = original;
});

describe("WhatsApp click-to-chat links", () => {
  it("normalizes a local number and URL-encodes the message", () => {
    process.env.NEXT_PUBLIC_DAIRY_WHATSAPP = "03279449956";
    const link = createWhatsAppLink("Hi Dairi, order DAI-123 (PKR 1,850). Please confirm.");
    expect(link).toBe("https://wa.me/923279449956?text=Hi%20Dairi%2C%20order%20DAI-123%20(PKR%201%2C850).%20Please%20confirm.");
  });

  it("returns null when the number is not configured", () => {
    process.env.NEXT_PUBLIC_DAIRY_WHATSAPP = "";
    expect(createWhatsAppLink("Hi")).toBeNull();
  });

  it("does not include personal data in an order link message", () => {
    process.env.NEXT_PUBLIC_DAIRY_WHATSAPP = "03279449956";
    const link = createWhatsAppLink("Hi Dairi, I placed order DAI-123 (PKR 1,850). Please confirm.");
    expect(link).not.toContain("03001234567");
    expect(link).not.toContain("Gulberg");
    expect(link).not.toContain("Main Road");
    expect(link).not.toContain("House 10");
  });
});
