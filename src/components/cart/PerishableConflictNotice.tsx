"use client";

import { useCartStore } from "@/store/cart";
import { useCity } from "@/hooks/useCity";

export const PERISHABLE_CONFLICT_MESSAGE = "Fresh Cream and Butter require cold-chain delivery and are currently available only in Lahore. Remove perishable items to ship Desi Ghee and Honey nationwide, or select Lahore as your delivery city.";

export default function PerishableConflictNotice() {
  const removePerishableItems = useCartStore((state) => state.removePerishableItems);
  const { chooseCity } = useCity();
  return (
    <aside role="alert" className="rounded-2xl border border-danger/30 bg-surface p-5 text-danger">
      <p className="text-sm leading-6">{PERISHABLE_CONFLICT_MESSAGE}</p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row"><button type="button" onClick={removePerishableItems} className="min-h-11 rounded-full bg-danger px-5 text-sm font-semibold text-white hover:bg-danger/90">Remove perishable items</button><button type="button" onClick={() => chooseCity("Lahore")} className="min-h-11 rounded-full border border-danger px-5 text-sm font-semibold text-danger hover:bg-white">Deliver in Lahore</button></div>
    </aside>
  );
}
