import Link from "next/link";
import { Fragment } from "react";
import { ArrowDown, ArrowRight, PackageCheck, Snowflake, Truck } from "lucide-react";

export function ColdChainStrip() {
  return (
    <section className="bg-canvas">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="rounded-[1.75rem] bg-pail-blue px-6 py-8 text-white sm:px-10 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-base font-semibold uppercase tracking-[0.18em] text-honey-gold">04 · Fresh delivery</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-white">How we keep it fresh.</h2>
            <p className="mt-4 max-w-xl leading-7 text-ink-muted">Fresh cream and butter require chilled delivery at 2–4°C and are available in Lahore. Ghee and honey are available in Lahore, Islamabad, Rawalpindi, and Karachi.</p>
          </div>
          <Link href="/how-we-keep-it-fresh" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full border-2 border-white px-5 py-2 text-base font-semibold text-white transition hover:bg-white hover:text-pail-blue">How we keep it fresh</Link>
        </div>
        <ol className="mt-8 grid gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
          {[
            { title: "Packed cold", Icon: PackageCheck },
            { title: "Kept at 2–4°C", Icon: Snowflake },
            { title: "Delivered to your door", Icon: Truck },
          ].map(({ title, Icon }, index) => (
            <Fragment key={title}>
              <li className="flex min-h-24 items-center gap-4 rounded-2xl border border-white/20 bg-pail-blue-deep px-4 py-3 text-base font-semibold text-white">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-honey-gold text-ink"><Icon aria-hidden="true" className="size-6" /></span>
                <span><span className="block text-sm font-medium text-white/75">Step 0{index + 1}</span>{title}</span>
                {index < 2 && <ArrowDown aria-hidden="true" className="ms-auto size-5 shrink-0 text-ghee-amber md:hidden" />}
              </li>
              {index < 2 && <ArrowRight aria-hidden="true" className="hidden size-6 text-ghee-amber md:block" />}
            </Fragment>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
}
