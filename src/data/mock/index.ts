import type { Category, Product, ProductVariant } from "@/types/product";

// DEMO ONLY: these integer PKR prices are temporary placeholders, not launch prices.
export const DEMO_PRICE_RUPEES = {
  cream250: 420,
  cream500: 760,
  butter250: 680,
  butter500: 1250,
  ghee500: 1850,
  ghee1kg: 3400,
  sidr250: 1500,
  sidr500: 2750,
  sidr1kg: 5100,
  wildflower250: 1150,
  wildflower500: 2100,
  wildflower1kg: 3900,
} as const;

const demoVariant = (id: string, productId: string, size: ProductVariant["size"], priceRupees: number, optionValue?: string): ProductVariant => ({
  id,
  productId,
  size,
  priceRupees,
  available: true,
  ...(optionValue ? { optionValue } : {}),
});

const demoBatch = (productId: string, date: string, code: string, expiry: string, storageNote: string): Product["batch"] => ({
  id: `demo-${productId}-batch`,
  productId,
  productionOrHarvestDate: date,
  batchCode: `DEMO-${code}`,
  expiresAt: expiry,
  storageNote,
  stockUnits: 24,
});

export const mockCategories: Category[] = [
  { slug: "fresh-cream", name: "Fresh Cream", description: "Chilled cream for tea, desserts, and everyday cooking.", imageSrc: "/images/cream.png" },
  { slug: "artisan-butter", name: "Butter", description: "Unsalted or lightly salted butter in two pack sizes.", imageSrc: "/images/butter.png" },
  { slug: "desi-ghee", name: "Pure Desi Ghee", description: "A pantry staple for cooking, baking, and sharing.", imageSrc: "/images/desi-ghee.png" },
  { slug: "raw-honey", name: "Raw Honey", description: "Sidr and wildflower honey in three pack sizes.", imageSrc: "/images/sidr-honey.png" },
];

export const mockProducts: Product[] = [
  {
    id: "fresh-cream",
    slug: "fresh-cream",
    name: "Fresh Cream",
    category: "fresh-cream",
    description: "A smooth, chilled cream for chai, desserts, and savoury cooking.",
    fulfillmentZone: "lahore_cold_chain",
    imageSrc: "/images/cream.png",
    imageAlt: "Fresh cream served in a white bowl",
    variants: [demoVariant("cream-250", "fresh-cream", "250g", DEMO_PRICE_RUPEES.cream250), demoVariant("cream-500", "fresh-cream", "500g", DEMO_PRICE_RUPEES.cream500)],
    batch: demoBatch("fresh-cream", "2026-12-04", "CREAM-0412", "2026-12-09", "DEMO: Keep chilled at 2–4°C. Confirm final storage instructions."),
    ingredients: "TODO: confirm final ingredient and allergen declaration.",
    originOrProcessNote: "TODO: confirm approved production and process information.",
  },
  {
    id: "butter",
    slug: "artisan-butter",
    name: "Butter",
    category: "artisan-butter",
    description: "Choose unsalted or lightly salted butter in a pack size that suits your kitchen.",
    fulfillmentZone: "lahore_cold_chain",
    imageSrc: "/images/butter.png",
    imageAlt: "Block of butter on a white butter dish",
    option: { label: "Butter type", values: ["Unsalted", "Lightly Salted"] },
    variants: [
      demoVariant("butter-unsalted-250", "butter", "250g", DEMO_PRICE_RUPEES.butter250, "Unsalted"),
      demoVariant("butter-unsalted-500", "butter", "500g", DEMO_PRICE_RUPEES.butter500, "Unsalted"),
      demoVariant("butter-salted-250", "butter", "250g", DEMO_PRICE_RUPEES.butter250, "Lightly Salted"),
      demoVariant("butter-salted-500", "butter", "500g", DEMO_PRICE_RUPEES.butter500, "Lightly Salted"),
    ],
    batch: demoBatch("butter", "2026-12-03", "BUTTER-0381", "2026-12-17", "DEMO: Keep chilled at 2–4°C. Confirm final storage instructions."),
    ingredients: "TODO: confirm ingredients for both butter types and allergen declaration.",
    originOrProcessNote: "TODO: confirm approved churn/process information.",
  },
  {
    id: "desi-ghee",
    slug: "desi-ghee",
    name: "Pure Desi Ghee",
    category: "desi-ghee",
    description: "Desi ghee in a protective glass jar for everyday cooking and sharing.",
    fulfillmentZone: "nationwide",
    imageSrc: "/images/desi-ghee.png",
    imageAlt: "Desi ghee being poured into a traditional clay pot",
    variants: [demoVariant("ghee-500", "desi-ghee", "500g", DEMO_PRICE_RUPEES.ghee500), demoVariant("ghee-1kg", "desi-ghee", "1kg", DEMO_PRICE_RUPEES.ghee1kg)],
    batch: demoBatch("desi-ghee", "2026-11-28", "GHEE-1128", "2028-11-28", "DEMO: Store sealed in a cool, dry place. Confirm final guidance."),
    ingredients: "TODO: confirm ingredients and allergen declaration.",
    originOrProcessNote: "TODO: confirm documented origin and process details before making claims.",
  },
  {
    id: "sidr-honey",
    slug: "sidr-honey",
    name: "Sidr Honey",
    category: "raw-honey",
    description: "Sidr honey in a protective jar, available in three pack sizes.",
    fulfillmentZone: "nationwide",
    imageSrc: "/images/sidr-honey.png",
    imageAlt: "Jar of Sidr honey on a wooden table",
    variants: [demoVariant("honey-sidr-250", "sidr-honey", "250g", DEMO_PRICE_RUPEES.sidr250), demoVariant("honey-sidr-500", "sidr-honey", "500g", DEMO_PRICE_RUPEES.sidr500), demoVariant("honey-sidr-1kg", "sidr-honey", "1kg", DEMO_PRICE_RUPEES.sidr1kg)],
    batch: demoBatch("sidr-honey", "2026-11-20", "HONEY-SIDR-1120", "2028-11-20", "DEMO: Store sealed away from direct sunlight. Confirm final guidance."),
    ingredients: "TODO: confirm final ingredient and allergen declaration.",
    originOrProcessNote: "TODO: confirm harvest region and evidence for product claims.",
    infantWarning: "Do not feed honey to infants under 12 months.",
  },
  {
    id: "wildflower-honey",
    slug: "wildflower-honey",
    name: "Wildflower Honey",
    category: "raw-honey",
    description: "Wildflower honey for tea, toast, and sharing, in three pack sizes.",
    fulfillmentZone: "nationwide",
    imageSrc: "/images/wildflower-honey.png",
    imageAlt: "Jar of wildflower honey among flowers",
    variants: [demoVariant("honey-wildflower-250", "wildflower-honey", "250g", DEMO_PRICE_RUPEES.wildflower250), demoVariant("honey-wildflower-500", "wildflower-honey", "500g", DEMO_PRICE_RUPEES.wildflower500), demoVariant("honey-wildflower-1kg", "wildflower-honey", "1kg", DEMO_PRICE_RUPEES.wildflower1kg)],
    batch: demoBatch("wildflower-honey", "2026-11-22", "HONEY-WILD-1122", "2028-11-22", "DEMO: Store sealed away from direct sunlight. Confirm final guidance."),
    ingredients: "TODO: confirm final ingredient and allergen declaration.",
    originOrProcessNote: "TODO: confirm harvest region and evidence for product claims.",
    infantWarning: "Do not feed honey to infants under 12 months.",
  },
];

export const getMockProduct = (slug: string) => mockProducts.find((item) => item.slug === slug);
