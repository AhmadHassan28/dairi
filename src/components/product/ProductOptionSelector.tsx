import type { Product } from "@/types/product";

export default function ProductOptionSelector({ option, selectedValue, onSelect }: {
  option: Product["option"];
  selectedValue: string;
  onSelect: (value: string) => void;
}) {
  if (!option) return null;
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-semibold text-ink">{option.label}</legend>
      <div className="flex flex-wrap gap-2">
        {option.values.map((value) => (
          <button key={value} type="button" aria-pressed={selectedValue === value} onClick={() => onSelect(value)} className={`min-h-11 rounded-full border px-4 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-honey-gold ${selectedValue === value ? "border-pail-blue bg-pail-blue text-white" : "border-border bg-surface text-ink hover:bg-vanilla-cream"}`}>
            {value}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
