import { formatDate } from "@/lib/format";
import type { Batch } from "@/types/product";

export default function BatchInfoPanel({ batch }: { batch: Batch }) {
  return (
    <section className="rounded-2xl bg-butter-tint p-5">
      <h2 className="font-display text-2xl font-semibold text-pail-blue">Batch details</h2>
      <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
        <div><dt className="font-semibold text-ink">Production / harvest date</dt><dd className="mt-1 text-ink-muted">{formatDate(batch.productionOrHarvestDate)}</dd></div>
        <div><dt className="font-semibold text-ink">Batch code</dt><dd className="mt-1 text-ink-muted">{batch.batchCode}</dd></div>
        <div><dt className="font-semibold text-ink">Best before</dt><dd className="mt-1 text-ink-muted">{formatDate(batch.expiresAt)}</dd></div>
        <div><dt className="font-semibold text-ink">Storage</dt><dd className="mt-1 text-ink-muted">{batch.storageNote}</dd></div>
      </dl>
    </section>
  );
}
