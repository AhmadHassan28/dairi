import { siteConfig } from "@/config/site";

function whatsappNumberDigits(value: string): string | null {
  if (!value || value.startsWith("TODO")) return null;
  const digits = value.replace(/\D/g, "");
  if (!digits) return null;
  if (digits.startsWith("00")) return digits.slice(2);
  if (digits.startsWith("0")) return `92${digits.slice(1)}`;
  return digits;
}

export function createWhatsAppLink(message: string): string | null {
  const number = whatsappNumberDigits(process.env.NEXT_PUBLIC_DAIRY_WHATSAPP ?? siteConfig.whatsapp);
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function createGenericWhatsAppLink(): string | null {
  return createWhatsAppLink("Hi Dairi, I have a question");
}
