import Link from "next/link";

export function ColdChainStrip() {
  return (
    <section className="bg-vanilla-cream">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:py-16">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-olive">Fresh delivery</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-pail-blue">Kept cool from our door to yours.</h2>
          <p className="mt-4 max-w-xl leading-7 text-ink-muted">Fresh cream and butter require chilled delivery and are available in Lahore. Ghee and honey are available in Lahore, Islamabad, Rawalpindi, and Karachi.</p>
        </div>
        <Link href="/how-we-keep-it-fresh" className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl border-2 border-pail-blue px-5 py-2 text-sm font-semibold text-pail-blue transition hover:bg-pail-blue hover:text-white">How we keep it fresh</Link>
      </div>
    </section>
  );
}
