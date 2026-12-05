import { z } from "zod";
import { addressSchema } from "@/lib/validation/address";

export const checkoutSchema = z.object({
  customerName: z.string().trim().min(2, "Enter your full name."),
  address: addressSchema,
  paymentMethod: z.enum(["cod", "bank_transfer", "card_or_wallet"]),
  deliverySlotId: z.string().optional(),
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
