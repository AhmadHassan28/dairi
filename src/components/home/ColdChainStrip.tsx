import Link from "next/link";
import { DoorOpen, PackageCheck, Snowflake } from "lucide-react";
import { MalaiChilledBagSvg } from "@/components/brand/MalaiIllustrations";

export function ColdChainStrip() {
  return (
    <section
      id="cold-chain"
      className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12 py-12"
    >
      <div className="relative bg-deep-blue text-light-on-primary-container rounded-xl p-7 sm:p-12 lg:p-16 overflow-hidden">
        <div
          className="hidden md:block absolute -left-1 top-24 w-7 h-7 bg-canvas-bg rounded-r-full"
          aria-hidden="true"
        />
        <div
          className="hidden md:block absolute -right-1 bottom-24 w-7 h-7 bg-canvas-bg rounded-l-full"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          <div className="lg:col-span-9 min-w-0 flex flex-col gap-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-5">
                <span className="font-display text-display-lg-mobile sm:text-display-xl text-honey-gold tabular-nums">
                  04
                </span>
                <div>
                  <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-on-primary uppercase tracking-tight">
                    How We Keep It Fresh
                  </h2>
                  <p className="font-body text-body-lg text-vanilla-cream mt-1">
                    Chilled from dawn till your darwaza—zero shortcuts.
                  </p>
                </div>
              </div>
              <Link
                href="/how-we-keep-it-fresh"
                className="inline-flex items-center justify-center rounded-full border-2 border-vanilla-cream text-vanilla-cream px-5 py-2.5 font-label text-label-md hover:bg-vanilla-cream hover:text-ink-dark transition-colors"
              >
                Cold-chain guide
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-pail-blue rounded-lg p-5 border border-vanilla-cream/20 flex flex-col gap-3">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-honey-gold text-ink-dark">
                  <PackageCheck className="size-6" aria-hidden="true" />
                </span>
                <h3 className="font-headline text-title-md text-light-on-primary">
                  1. Packed Cold
                </h3>
                <p className="font-body text-body-md text-vanilla-cream">
                  Sealed in insulated tubs at our Lahore hub at sunrise.
                </p>
              </div>

              <div className="bg-pail-blue rounded-lg p-5 border border-vanilla-cream/20 flex flex-col gap-3">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-honey-gold text-ink-dark">
                  <Snowflake className="size-6" aria-hidden="true" />
                </span>
                <h3 className="font-headline text-title-md text-light-on-primary">
                  2. Delivered 2–4°C
                </h3>
                <p className="font-body text-body-md text-vanilla-cream">
                  Ice-lined rider bags keep cream and butter crisp all route.
                </p>
              </div>

              <div className="bg-pail-blue rounded-lg p-5 border border-vanilla-cream/20 flex flex-col gap-3">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-honey-gold text-ink-dark">
                  <DoorOpen className="size-6" aria-hidden="true" />
                </span>
                <h3 className="font-headline text-title-md text-light-on-primary">
                  3. At Your Door
                </h3>
                <p className="font-body text-body-md text-vanilla-cream">
                  Morning (7–10 AM) or Evening (5–8 PM) slots straight to you.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 min-w-0 flex justify-center">
            <div
              className="w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center"
              aria-label="Malai peeking out of a Dairi chilled delivery bag"
            >
              <MalaiChilledBagSvg />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
