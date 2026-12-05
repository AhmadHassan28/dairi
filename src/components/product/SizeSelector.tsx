import type { ProductVariant } from "@/types/product";

type SizeSelectorProps = {
  variants: ProductVariant[];
  selectedVariantId: string;
  onSelect: (variantId: string) => void;
};

export default function SizeSelector({ variants, selectedVariantId, onSelect }: SizeSelectorProps) {
  return (
    <div aria-label="Pack size" className="flex flex-wrap gap-2">
      {variants.map((variant) => (
        <button
          key={variant.id}
          type="button"
          aria-pressed={variant.id === selectedVariantId}
          disabled={!variant.available}
          onClick={() => onSelect(variant.id)}
          className={`min-h-11 rounded-full border px-3 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-honey-gold disabled:cursor-not-allowed disabled:opacity-50 ${variant.id === selectedVariantId ? "border-pail-blue bg-pail-blue text-white" : "border-border bg-surface text-ink hover:bg-vanilla-cream"}`}
        >
          {variant.size}
        </button>
      ))}
    </div>
  );
}
