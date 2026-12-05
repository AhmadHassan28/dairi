import type { ProductVariant } from "@/types/product";

type SizeSelectorProps = {
  variants: ProductVariant[];
  selectedVariantId: string;
  onSelect: (variantId: string) => void;
  compact?: boolean;
};

export default function SizeSelector({ variants, selectedVariantId, onSelect, compact = false }: SizeSelectorProps) {
  return (
    <div aria-label="Pack size" className="flex flex-wrap gap-2">
      {variants.map((variant) => (
        <button
          key={variant.id}
          type="button"
          aria-pressed={variant.id === selectedVariantId}
          disabled={!variant.available}
          onClick={() => onSelect(variant.id)}
          className={`rounded-full border-[1.5px] text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-honey-gold disabled:cursor-not-allowed disabled:opacity-50 ${compact ? "min-h-9 px-3" : "min-h-11 px-4"} ${variant.id === selectedVariantId ? "border-pail-blue bg-pail-blue text-white" : "border-pail-blue bg-surface text-ink hover:bg-vanilla-cream"}`}
        >
          {variant.size}
        </button>
      ))}
    </div>
  );
}
