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

export const HERO_GROUP_IMAGE = "/images/stitch/hero.jpg";

const demoVariant = (
  id: string,
  productId: string,
  size: ProductVariant["size"],
  priceRupees: number,
  optionValue?: string,
): ProductVariant => ({
  id,
  productId,
  size,
  priceRupees,
  available: true,
  ...(optionValue ? { optionValue } : {}),
});

const demoBatch = (
  productId: string,
  date: string,
  code: string,
  expiry: string,
  storageNote: string,
): Product["batch"] => ({
  id: `demo-${productId}-batch`,
  productId,
  productionOrHarvestDate: date,
  batchCode: `DEMO-${code}`,
  expiresAt: expiry,
  storageNote,
  stockUnits: 24,
});

export const mockCategories: Category[] = [
  {
    slug: "fresh-cream",
    name: "Fresh Cream",
    description: "Thick malai, Lahore morning drop.",
    imageSrc: "/images/stitch/fresh-cream.jpg",
  },
  {
    slug: "artisan-butter",
    name: "Artisan Butter",
    description: "Unsalted or lightly salted butter in two pack sizes.",
    imageSrc: "/images/stitch/butter.jpg",
  },
  {
    slug: "desi-ghee",
    name: "Desi Ghee",
    description: "Slow-simmered golden danedar in protective glass jars.",
    imageSrc: "/images/stitch/desi-ghee.jpg",
  },
  {
    slug: "raw-honey",
    name: "Raw Honey",
    description: "Sidr & Wildflower harvests in three glass jar sizes.",
    imageSrc: "/images/stitch/sidr-honey.jpg",
  },
];

export const mockProducts: Product[] = [
  {
    id: "fresh-cream",
    slug: "fresh-cream",
    name: "Fresh Cream",
    category: "fresh-cream",
    categoryLabel: "Fresh Cream",
    categoryUpper: "FRESH CREAM",
    shortTagline: "Thick malai, Lahore morning drop",
    description:
      "Rich, spoon-standing dairy cream skimmed fresh and packed cold in sealed tubs for Lahore breakfast tables.",
    fulfillmentZone: "lahore_cold_chain",
    imageSrc: "/images/stitch/fresh-cream.jpg",
    imageAlt: "Dairi Fresh Cream tub",
    variants: [
      demoVariant("cream-250", "fresh-cream", "250g", DEMO_PRICE_RUPEES.cream250),
      demoVariant("cream-500", "fresh-cream", "500g", DEMO_PRICE_RUPEES.cream500),
    ],
    batch: demoBatch(
      "fresh-cream",
      "2026-12-04",
      "CREAM-0412",
      "2026-12-09",
      "DEMO: Keep chilled at 2–4°C. Confirm final storage instructions.",
    ),
    batchLabel: "Production date",
    shelfLife: "5 days chilled (demo)",
    storageShort: "Keep at 2–4°C",
    sizeFieldLabel: "Tub size",
    ingredients: "TODO: confirm final ingredient and allergen declaration. Contains milk.",
    originOrProcessNote: "TODO: confirm approved production and process information.",
    galleryTiles: [
      {
        id: "photo",
        label: "Main Tub",
        type: "photo",
        caption: "Chilled 250g & 500g sealed Dairi fresh cream tub.",
      },
      {
        id: "spoon",
        label: "Thick Malai",
        type: "card-light",
        caption: "Spoon-standing dairy cream packed cold for Lahore tables.",
      },
      {
        id: "seal",
        label: "Chilled Seal",
        type: "card-blue",
        caption: "Packed cold at 2–4°C in insulated rider bags.",
      },
      {
        id: "batch",
        label: "Batch Stamp",
        type: "card-light",
        caption: "Batch DEMO-CREAM-0412 • Packed 4 Dec 2026.",
      },
    ],
    accordions: [
      {
        title: "Storage",
        content:
          "Refrigerate immediately at 2–4°C upon delivery. Keep the tub tightly sealed and enjoy within 5 days (demo shelf-life).",
        defaultOpen: true,
      },
      {
        title: "Ingredients",
        content: "TODO: confirm final ingredient and allergen declaration. Contains milk.",
      },
      {
        title: "Delivery",
        content:
          "Lahore only via chilled rider bags. Choose Morning (7:00–10:00 AM) or Evening (5:00–8:00 PM) at checkout. Flat fee PKR 300.",
      },
      {
        title: "Replacement",
        content:
          "TODO: confirm perishable replacement claim window and WhatsApp photo requirements.",
      },
    ],
    malaiQuote: "Thick enough to stand a spoon in.",
  },
  {
    id: "butter",
    slug: "artisan-butter",
    name: "Butter",
    category: "artisan-butter",
    categoryLabel: "Artisan Butter",
    categoryUpper: "ARTISAN BUTTER",
    shortTagline: "Unsalted or lightly salted block",
    description:
      "Makkhan lagao, zindagi banao. Unsalted or lightly salted dairy butter packed cold for Lahore parathas and toast.",
    fulfillmentZone: "lahore_cold_chain",
    imageSrc: "/images/stitch/butter.jpg",
    imageAlt: "Dairi Butter block on a dish",
    option: { label: "Style", values: ["Unsalted", "Lightly Salted"] },
    variants: [
      demoVariant("butter-unsalted-250", "butter", "250g", DEMO_PRICE_RUPEES.butter250, "Unsalted"),
      demoVariant("butter-unsalted-500", "butter", "500g", DEMO_PRICE_RUPEES.butter500, "Unsalted"),
      demoVariant("butter-salted-250", "butter", "250g", DEMO_PRICE_RUPEES.butter250, "Lightly Salted"),
      demoVariant("butter-salted-500", "butter", "500g", DEMO_PRICE_RUPEES.butter500, "Lightly Salted"),
    ],
    batch: demoBatch(
      "butter",
      "2026-12-03",
      "BUTTER-0381",
      "2026-12-17",
      "DEMO: Keep chilled at 2–4°C. Confirm final storage instructions.",
    ),
    batchLabel: "Production date",
    shelfLife: "14 days chilled (demo)",
    storageShort: "Keep at 2–4°C",
    sizeFieldLabel: "Pack size",
    ingredients: "TODO: confirm ingredients for both butter types and allergen declaration. Contains milk.",
    originOrProcessNote: "TODO: confirm approved churn/process information.",
    galleryTiles: [
      {
        id: "photo",
        label: "Butter Block",
        type: "photo",
        caption: "Small-batch butter block wrapped in parchment.",
      },
      {
        id: "dish",
        label: "Butter Dish",
        type: "card-light",
        caption: "Available unsalted or lightly salted at the same price.",
      },
      {
        id: "seal",
        label: "Chilled Seal",
        type: "card-blue",
        caption: "Delivered in ice-lined rider bags at 2–4°C across Lahore.",
      },
      {
        id: "batch",
        label: "Batch Stamp",
        type: "card-light",
        caption: "Batch DEMO-BUTTER-0381 • Churned 3 Dec 2026.",
      },
    ],
    accordions: [
      {
        title: "Storage",
        content:
          "Keep refrigerated at 2–4°C right away. Confirm final freezer storage guidance before launch.",
        defaultOpen: true,
      },
      {
        title: "Ingredients",
        content: "TODO: confirm ingredients for both Unsalted and Lightly Salted variants. Contains milk.",
      },
      {
        title: "Delivery",
        content:
          "Lahore only via chilled rider bags. Choose Morning (7:00–10:00 AM) or Evening (5:00–8:00 PM) at checkout. Flat fee PKR 300.",
      },
      {
        title: "Replacement",
        content:
          "TODO: confirm perishable replacement claim window and WhatsApp photo requirements.",
      },
    ],
    malaiQuote: "Melts onto hot toast before you blink.",
  },
  {
    id: "desi-ghee",
    slug: "desi-ghee",
    name: "Pure Desi Ghee",
    category: "desi-ghee",
    categoryLabel: "Desi Ghee",
    categoryUpper: "DESI GHEE",
    shortTagline: "Slow-simmered golden danedar",
    description:
      "Desi ghee slow-simmered in small batches and packed in protective glass jars for cooking and sharing.",
    fulfillmentZone: "nationwide",
    imageSrc: "/images/stitch/desi-ghee.jpg",
    imageAlt: "Dairi Pure Desi Ghee glass jar",
    variants: [
      demoVariant("ghee-500", "desi-ghee", "500g", DEMO_PRICE_RUPEES.ghee500),
      demoVariant("ghee-1kg", "desi-ghee", "1kg", DEMO_PRICE_RUPEES.ghee1kg),
    ],
    batch: demoBatch(
      "desi-ghee",
      "2026-11-28",
      "GHEE-1128",
      "2028-11-28",
      "DEMO: Store sealed in a cool, dry place. Confirm final guidance.",
    ),
    batchLabel: "Production date",
    shelfLife: "12 months (demo)",
    storageShort: "Cool, dry place",
    sizeFieldLabel: "Jar size",
    ingredients: "TODO: confirm ingredients and allergen declaration. Contains milk.",
    originOrProcessNote: "TODO: confirm documented origin and process details before making claims.",
    galleryTiles: [
      {
        id: "photo",
        label: "Glass Jar",
        type: "photo",
        caption: "Golden danedar desi ghee sealed in a protective glass jar.",
      },
      {
        id: "danedar",
        label: "Danedar Grain",
        type: "card-light",
        caption: "Slow-cooled for signature grainy danedar texture.",
      },
      {
        id: "seal",
        label: "Airtight Lid",
        type: "card-blue",
        caption: "Cushioned transit packaging for 4-city courier dispatch.",
      },
      {
        id: "batch",
        label: "Batch Stamp",
        type: "card-light",
        caption: "Batch DEMO-GHEE-1128 • Simmered 28 Nov 2026.",
      },
    ],
    accordions: [
      {
        title: "Storage",
        content:
          "Store in a cool, dry cupboard away from moisture. Always use a clean, dry spoon. Refrigeration is not required.",
        defaultOpen: true,
      },
      {
        title: "Ingredients",
        content: "TODO: confirm ingredients and allergen declaration. Contains milk.",
      },
      {
        title: "Delivery",
        content:
          "Ships across Lahore, Islamabad, Rawalpindi, and Karachi in cushioned protective glass jars. Flat fee PKR 300.",
      },
      {
        title: "Replacement",
        content:
          "TODO: confirm replacement claim window for cracked or leaking jars.",
      },
    ],
    malaiQuote: "Golden aroma that fills the whole kitchen.",
  },
  {
    id: "sidr-honey",
    slug: "sidr-honey",
    name: "Sidr Honey",
    category: "raw-honey",
    categoryLabel: "Raw Honey",
    categoryUpper: "RAW HONEY",
    shortTagline: "Sidr seasonal harvest, protective glass jar",
    description:
      "Fragrant Sidr honey jarred from seasonal harvests in protective glass jars. Rich caramel depth with a warm finish.",
    fulfillmentZone: "nationwide",
    imageSrc: "/images/stitch/sidr-honey.jpg",
    imageAlt: "Dairi Sidr Honey glass jar",
    variants: [
      demoVariant("honey-sidr-250", "sidr-honey", "250g", DEMO_PRICE_RUPEES.sidr250),
      demoVariant("honey-sidr-500", "sidr-honey", "500g", DEMO_PRICE_RUPEES.sidr500),
      demoVariant("honey-sidr-1kg", "sidr-honey", "1kg", DEMO_PRICE_RUPEES.sidr1kg),
    ],
    batch: demoBatch(
      "sidr-honey",
      "2026-11-20",
      "HONEY-SIDR-1120",
      "2028-11-20",
      "DEMO: Store sealed away from direct sunlight. Confirm final guidance.",
    ),
    batchLabel: "Harvest date",
    shelfLife: "24 months (demo)",
    storageShort: "Cool, dry place",
    sizeFieldLabel: "Jar size",
    ingredients: "TODO: confirm final ingredient and allergen declaration.",
    originOrProcessNote: "TODO: confirm harvest region and evidence for product claims.",
    infantWarning: "Do not feed honey to infants under 12 months.",
    extraBatchFields: [
      { label: "Harvest region", value: "TODO: confirm harvest region" },
      { label: "Lab report", value: "TODO: link pending upload" },
    ],
    galleryTiles: [
      {
        id: "photo",
        label: "Sidr Jar",
        type: "photo",
        caption: "Sidr honey in a sealed protective glass jar.",
      },
      {
        id: "pour",
        label: "Amber Pour",
        type: "card-light",
        caption: "Thick, slow-dripping amber texture with floral caramel notes.",
      },
      {
        id: "seal",
        label: "Glass Seal",
        type: "card-blue",
        caption: "Protective cushioned glass jar ready for 4-city delivery.",
      },
      {
        id: "batch",
        label: "Batch Stamp",
        type: "card-light",
        caption: "Batch DEMO-HONEY-SIDR-1120 • Harvested 20 Nov 2026.",
      },
    ],
    accordions: [
      {
        title: "Storage",
        content:
          "Store tightly capped at room temperature away from direct sunlight. Do not refrigerate.",
        defaultOpen: true,
      },
      {
        title: "Ingredients",
        content: "TODO: confirm final ingredient declaration. Do not feed honey to infants under 12 months.",
      },
      {
        title: "Delivery",
        content:
          "Ships across Lahore, Islamabad, Rawalpindi, and Karachi in cushioned glass jars. Flat fee PKR 300.",
      },
      {
        title: "Replacement",
        content:
          "TODO: confirm replacement claim window for cracked or leaking jars.",
      },
    ],
    malaiQuote: "Deep, floral drizzle from seasonal blooms.",
  },
  {
    id: "wildflower-honey",
    slug: "wildflower-honey",
    name: "Wildflower Honey",
    category: "raw-honey",
    categoryLabel: "Raw Honey",
    categoryUpper: "RAW HONEY",
    shortTagline: "Bright everyday wildflower harvest",
    description:
      "Light, bright wildflower honey in protective glass jars. Ideal for morning chai, warm toast, and sharing.",
    fulfillmentZone: "nationwide",
    imageSrc: "/images/stitch/wildflower-honey.jpg",
    imageAlt: "Dairi Wildflower Honey glass jar",
    variants: [
      demoVariant("honey-wildflower-250", "wildflower-honey", "250g", DEMO_PRICE_RUPEES.wildflower250),
      demoVariant("honey-wildflower-500", "wildflower-honey", "500g", DEMO_PRICE_RUPEES.wildflower500),
      demoVariant("honey-wildflower-1kg", "wildflower-honey", "1kg", DEMO_PRICE_RUPEES.wildflower1kg),
    ],
    batch: demoBatch(
      "wildflower-honey",
      "2026-11-22",
      "HONEY-WILD-1122",
      "2028-11-22",
      "DEMO: Store sealed away from direct sunlight. Confirm final guidance.",
    ),
    batchLabel: "Harvest date",
    shelfLife: "24 months (demo)",
    storageShort: "Cool, dry place",
    sizeFieldLabel: "Jar size",
    ingredients: "TODO: confirm final ingredient and allergen declaration.",
    originOrProcessNote: "TODO: confirm harvest region and evidence for product claims.",
    infantWarning: "Do not feed honey to infants under 12 months.",
    extraBatchFields: [
      { label: "Harvest region", value: "TODO: confirm harvest region" },
      { label: "Lab report", value: "TODO: link pending upload" },
    ],
    galleryTiles: [
      {
        id: "photo",
        label: "Wildflower Jar",
        type: "photo",
        caption: "Golden wildflower honey in a protective glass jar.",
      },
      {
        id: "pour",
        label: "Golden Drizzle",
        type: "card-light",
        caption: "Bright floral notes crafted for daily tea and toast.",
      },
      {
        id: "seal",
        label: "Glass Seal",
        type: "card-blue",
        caption: "Tamper-sealed lid & cushioned packaging for 4 cities.",
      },
      {
        id: "batch",
        label: "Batch Stamp",
        type: "card-light",
        caption: "Batch DEMO-HONEY-WILD-1122 • Harvested 22 Nov 2026.",
      },
    ],
    accordions: [
      {
        title: "Storage",
        content:
          "Store tightly capped at room temperature away from direct sunlight. Crystallisation is natural; warm the jar gently in water.",
        defaultOpen: true,
      },
      {
        title: "Ingredients",
        content: "TODO: confirm final ingredient declaration. Do not feed honey to infants under 12 months.",
      },
      {
        title: "Delivery",
        content:
          "Ships across Lahore, Islamabad, Rawalpindi, and Karachi in cushioned glass jars. Flat fee PKR 300.",
      },
      {
        title: "Replacement",
        content:
          "TODO: confirm replacement claim window for cracked or leaking jars.",
      },
    ],
    malaiQuote: "Bright everyday sweetness for chai and toast.",
  },
];

export const getMockProduct = (slug: string) =>
  mockProducts.find((item) => item.slug === slug);
