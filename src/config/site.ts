export const siteConfig = {
  name: "Dairi",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  tagline: "Pure Dairy & Raw Honey. Farm-Fresh to Your Doorstep.",
  phone: process.env.NEXT_PUBLIC_DAIRY_PHONE ?? "TODO: Lahore dispatch phone",
  whatsapp: process.env.NEXT_PUBLIC_DAIRY_WHATSAPP ?? "TODO: WhatsApp number",
  dispatchAddress: process.env.NEXT_PUBLIC_DAIRY_DISPATCH_ADDRESS ?? "TODO: Lahore dispatch hub address",
  deliveryFeeRupees: 300,
} as const;
