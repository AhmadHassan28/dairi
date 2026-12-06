import { mockProducts } from "@/data/mock";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Product } from "@/types/product";
import type { DeliverySlot } from "@/types/order";

function formatSlotTime(value: string | null): string {
  if (!value) return "";
  const [hoursText, minutes] = value.split(":");
  const hours = Number(hoursText);
  if (!Number.isFinite(hours)) return value;
  const suffix = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;
  return `${displayHours}:${minutes} ${suffix}`;
}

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

export async function getAvailableDeliverySlots(): Promise<DeliverySlot[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("available_delivery_slots")
    .select("id, slot_date, template_name, starts_at, ends_at, cutoff_at, capacity, booked_count, remaining_capacity, is_open")
    .order("slot_date", { ascending: true })
    .order("starts_at", { ascending: true });

  if (error) throw new Error(`Unable to load delivery slots: ${error.message}`);

  return (data ?? []).flatMap((slot) => {
    if (!slot.id || !slot.slot_date || !slot.template_name || !slot.starts_at || !slot.ends_at || !slot.cutoff_at) {
      return [];
    }
    const label = slot.template_name.toLowerCase().includes("evening") ? "Evening" : "Morning";
    return [{
      id: slot.id,
      slotDate: slot.slot_date,
      label,
      startTime: formatSlotTime(slot.starts_at),
      endTime: formatSlotTime(slot.ends_at),
      cutOffAt: `${slot.slot_date}T${slot.cutoff_at}+05:00`,
      capacity: slot.capacity ?? 0,
      reserved: slot.booked_count ?? 0,
      remainingCapacity: slot.remaining_capacity ?? 0,
      isOpen: slot.is_open === true,
    }];
  });
}
