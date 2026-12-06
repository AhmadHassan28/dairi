import { z } from "zod";
import { supportedCities } from "@/config/cities";

const pakistanMobile = /^3\d{9}$/;

export function normalizePakistanPhone(value: string): string | null {
  const digits = value.replace(/\D/g, "");
  const local = digits.startsWith("0092")
    ? digits.slice(4)
    : digits.startsWith("92")
    ? digits.slice(2)
    : digits.startsWith("0")
      ? digits.slice(1)
      : digits;
  if (!pakistanMobile.test(local)) return null;
  return `+92 ${local.slice(0, 3)} ${local.slice(3)}`;
}

export const addressSchema = z.object({
  city: z.enum(supportedCities, { error: "Choose one of the supported delivery cities." }),
  areaOrSector: z.string().trim().min(2, "Enter your area, sector, or phase."),
  street: z.string().trim().min(1, "Enter your street or road."),
  houseNumber: z.string().trim().min(1, "Enter your house or flat number."),
  landmark: z.string().trim().optional(),
  notes: z.string().trim().max(500, "Keep delivery notes under 500 characters.").optional(),
  phone: z.string().trim().transform((value, context) => {
    const normalized = normalizePakistanPhone(value);
    if (!normalized) {
      context.addIssue({ code: "custom", message: "Enter a Pakistani mobile number, e.g. 0300 1234567." });
      return z.NEVER;
    }
    return normalized;
  }),
});

export type AddressFormValues = z.infer<typeof addressSchema>;
