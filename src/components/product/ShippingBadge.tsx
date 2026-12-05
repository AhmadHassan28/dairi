import { isColdChainZone } from "@/lib/delivery";
import type { FulfillmentZone } from "@/types/product";

export default function ShippingBadge({ fulfillmentZone }: { fulfillmentZone: FulfillmentZone }) {
  const coldChain = isColdChainZone(fulfillmentZone);
  return (
    <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${coldChain ? "border-ghee-amber text-ghee-amber" : "border-meadow-green text-meadow-green"}`}>
      {coldChain ? "Lahore only" : "Available in 4 cities"}
    </span>
  );
}
