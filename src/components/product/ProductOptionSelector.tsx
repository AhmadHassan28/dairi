import type { Product } from "@/types/product";

export default function ProductOptionSelector({ option, selectedValue, onSelect, compact = false }: {
  option: Product["option"];
  selectedValue: string;
  onSelect: (value: string) => void;
  compact?: boolean;
}) {
  if (!option) return null;
  return (
    <fieldset>
      <legend className={compact ? "sr-only" : "mb-3 text-sm font-semibold text-ink"}>{option.label}</legend>
      <div className="flex flex-wrap items-center gap-2">
        {compact && <span aria-hidden="true" className="text-sm font-semibold text-ink">Type</span>}
        {option.values.map((value) => (
          <button key={value} type="button" aria-pressed={selectedValue === value} onClick={() => onSelect(value)} className={`rounded-full border-[1.5px] text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-honey-gold ${compact ? "min-h-9 px-2" : "min-h-11 px-4"} ${selectedValue === value ? "border-pail-blue bg-pail-blue text-white" : "border-pail-blue bg-surface text-ink hover:bg-vanilla-cream"}`}>
            {value}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
