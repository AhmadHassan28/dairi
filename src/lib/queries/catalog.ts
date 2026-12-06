import { mockProducts } from "@/data/mock";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Product } from "@/types/product";

/**
 * Reads the active catalogue from Supabase while keeping presentation-only
 * content (gallery tiles and approved copy placeholders) in the typed UI model.
 * Prices, active variants, availability, and batch records come from Supabase.
 */
export async function getCatalogProducts(): Promise<Product[]> {
  const supabase = await createSupabaseServerClient();
  const [productsResult, variantsResult, batchesResult, availabilityResult] =
    await Promise.all([
      supabase
        .from("products")
        .select(
          "id, slug, name, description, short_tagline, fulfillment_zone, image_src, image_alt, ingredients, origin_or_process_note, storage_short, shelf_life, infant_warning, category_id",
        )
        .eq("is_active", true),
      supabase
        .from("product_variants")
        .select("id, product_id, size, option_label, option_value, price_rupees")
        .eq("is_active", true),
      supabase
        .from("catalog_batches")
        .select("id, variant_id, batch_code, production_or_harvest_date, expires_at, storage_note"),
      supabase.from("variant_availability").select("variant_id, in_stock"),
    ]);

  const firstError = [
    productsResult.error,
    variantsResult.error,
    batchesResult.error,
    availabilityResult.error,
  ].find(Boolean);
  if (firstError) throw new Error(`Unable to load the catalogue: ${firstError.message}`);

  const dbVariants = variantsResult.data ?? [];
  const dbBatches = batchesResult.data ?? [];
  const availability = new Map(
    (availabilityResult.data ?? []).map((row) => [row.variant_id, row.in_stock === true]),
  );

  return (productsResult.data ?? []).flatMap((dbProduct) => {
    const presentationProduct = mockProducts.find((product) => product.slug === dbProduct.slug);
    if (!presentationProduct) return [];

    const variants = dbVariants
      .filter((variant) => variant.product_id === dbProduct.id)
      .flatMap((dbVariant) => {
        const presentationVariant = presentationProduct.variants.find(
          (variant) =>
            variant.size === dbVariant.size &&
            (variant.optionValue ?? null) === (dbVariant.option_value ?? null),
        );
        if (!presentationVariant) return [];

        return [
          {
            ...presentationVariant,
            databaseId: dbVariant.id,
            priceRupees: dbVariant.price_rupees,
            available: availability.get(dbVariant.id) ?? false,
          },
        ];
      });

    if (variants.length === 0) return [];

    const firstVariant = dbVariants.find((variant) => variant.product_id === dbProduct.id);
    const dbBatch = firstVariant
      ? dbBatches.find((batch) => batch.variant_id === firstVariant.id)
      : undefined;

    return [
      {
        ...presentationProduct,
        name: dbProduct.name,
        description: dbProduct.description,
        shortTagline: dbProduct.short_tagline,
        fulfillmentZone: dbProduct.fulfillment_zone,
        imageSrc: dbProduct.image_src ?? presentationProduct.imageSrc,
        imageAlt: dbProduct.image_alt,
        ingredients: dbProduct.ingredients,
        originOrProcessNote: dbProduct.origin_or_process_note,
        storageShort: dbProduct.storage_short,
        shelfLife: dbProduct.shelf_life,
        infantWarning: dbProduct.infant_warning ?? undefined,
        variants,
        batch: dbBatch
          ? {
              id: dbBatch.id ?? presentationProduct.batch.id,
              productId: presentationProduct.id,
              productionOrHarvestDate:
                dbBatch.production_or_harvest_date ?? presentationProduct.batch.productionOrHarvestDate,
              batchCode: dbBatch.batch_code ?? presentationProduct.batch.batchCode,
              expiresAt: dbBatch.expires_at ?? presentationProduct.batch.expiresAt,
              storageNote: dbBatch.storage_note ?? presentationProduct.batch.storageNote,
              stockUnits: presentationProduct.batch.stockUnits,
            }
          : presentationProduct.batch,
      },
    ];
  });
}

export async function getCatalogProduct(slug: string): Promise<Product | undefined> {
  const products = await getCatalogProducts();
  return products.find((product) => product.slug === slug);
}
