import { z } from "zod";
import { supportedCities } from "@/config/cities";

const pakistanPhone = /^(?:\+?92|0)?3\d{9}$/;

export const addressSchema = z.object({
  city: z.enum(supportedCities, { error: "Choose one of the supported delivery cities." }),
  areaOrSector: z.string().trim().min(2, "Enter your area, sector, or phase."),
  street: z.string().trim().min(1, "Enter your street or road."),
  houseNumber: z.string().trim().min(1, "Enter your house or flat number."),
  landmark: z.string().trim().optional(),
  notes: z.string().trim().max(500, "Keep delivery notes under 500 characters.").optional(),
  phone: z.string().trim().regex(pakistanPhone, "Enter a Pakistani mobile number, e.g. 0300 1234567."),
});

export type AddressFormValues = z.infer<typeof addressSchema>;
