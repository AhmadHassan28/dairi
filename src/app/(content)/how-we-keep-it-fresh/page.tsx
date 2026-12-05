import {
  ArrowDown,
  ArrowRight,
  ChevronDown,
  DoorOpen,
  Moon,
  ShieldCheck,
  Snowflake,
  Sun,
  Truck,
} from "lucide-react";
import { MalaiColdBoxSvg } from "@/components/brand/MalaiIllustrations";

export default function HowWeKeepItFreshPage() {
  return (
    <main
      id="top"
      className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-12 flex flex-col gap-8 sm:gap-12"
    >
      {/* BLOB HEADER: "04 HOW WE KEEP IT FRESH" + MALAI IN A DELIVERY BAG */}
      <section className="relative bg-deep-blue text-light-on-primary rounded-xl p-6 sm:p-10 lg:p-12 overflow-hidden">
        <div
          className="hidden md:block absolute -left-1 top-1/2 -translate-y-1/2 w-5 h-10 bg-canvas-bg rounded-r-full"
          aria-hidden="true"
        />
        <div
          className="hidden md:block absolute -right-1 top-1/2 -translate-y-1/2 w-5 h-10 bg-canvas-bg rounded-l-full"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 sm:gap-10">
          <div className="lg:col-span-8 flex flex-col items-start gap-4">
            <span className="font-display text-display-lg-mobile sm:text-display-lg text-honey-gold tabular-nums">
              04
            </span>
            <h1 className="font-display text-display-xl-mobile sm:text-display-xl text-light-on-primary">
              HOW WE KEEP IT FRESH
            </h1>
            <p className="font-body text-body-md sm:text-body-lg text-vanilla-cream max-w-2xl">
              Chilled at every turn, from our Lahore cold room to your breakfast table.
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-center pt-2 lg:pt-0">
            <div
              className="w-44 h-44 sm:w-64 sm:h-64 flex items-center justify-center"
              aria-label="Malai peeking out of a Dairi cold delivery bag"
            >
              <MalaiColdBoxSvg />
            </div>
          </div>
        </div>
      </section>

      {/* 3-STEP TIMELINE WITH ICONS & CONNECTING ARROWS */}
      <section className="bg-card-surface border border-cream-border rounded-xl p-5 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-11 items-center gap-3 lg:gap-4">
          {/* Step 1 */}
          <div className="lg:col-span-3 bg-vanilla-cream border border-cream-border rounded-lg lg:rounded-xl p-4 sm:p-6 flex lg:flex-col items-start gap-3 h-full">
            <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full bg-pail-blue text-light-on-primary flex items-center justify-center">
              <Snowflake className="size-5 sm:size-6" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="hidden lg:inline font-label text-label-md text-pail-blue tabular-nums">
                Step 1
              </span>
              <h2 className="font-display text-title-lg text-ink-dark">1. Packed cold</h2>
              <p className="font-body text-body-md text-ink-muted">
                Sealed at dawn in chilled tubs inside insulated cold boxes.
              </p>
            </div>
          </div>

          {/* Arrow 1 -> 2 */}
          <div className="lg:col-span-1 flex justify-center">
            <ArrowRight
              className="hidden lg:block size-7 text-honey-gold"
              aria-hidden="true"
            />
            <ArrowDown
              className="lg:hidden size-6 text-honey-gold"
              aria-hidden="true"
            />
          </div>

          {/* Step 2 */}
          <div className="lg:col-span-3 bg-vanilla-cream border border-cream-border rounded-lg lg:rounded-xl p-4 sm:p-6 flex lg:flex-col items-start gap-3 h-full">
            <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full bg-honey-gold text-ink-dark flex items-center justify-center">
              <Truck className="size-5 sm:size-6" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="hidden lg:inline font-label text-label-md text-pail-blue tabular-nums">
                Step 2
              </span>
              <h2 className="font-display text-title-lg text-ink-dark">
                2. Delivered at 2–4°C
              </h2>
              <p className="font-body text-body-md text-ink-muted">
                Ice packs keep Lahore dairy crisp through city traffic.
              </p>
            </div>
          </div>

          {/* Arrow 2 -> 3 */}
          <div className="lg:col-span-1 flex justify-center">
            <ArrowRight
              className="hidden lg:block size-7 text-honey-gold"
              aria-hidden="true"
            />
            <ArrowDown
              className="lg:hidden size-6 text-honey-gold"
              aria-hidden="true"
            />
          </div>

          {/* Step 3 */}
          <div className="lg:col-span-3 bg-vanilla-cream border border-cream-border rounded-lg lg:rounded-xl p-4 sm:p-6 flex lg:flex-col items-start gap-3 h-full">
            <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full bg-meadow-green text-light-on-fresh flex items-center justify-center">
              <DoorOpen className="size-5 sm:size-6" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="hidden lg:inline font-label text-label-md text-pail-blue tabular-nums">
                Step 3
              </span>
              <h2 className="font-display text-title-lg text-ink-dark">3. At your door</h2>
              <p className="font-body text-body-md text-ink-muted">
                Handed straight to you—ready for the fridge or hot toast.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DELIVERY SLOTS + COMPARISON CARD */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
        {/* Delivery Slots Card */}
        <div className="lg:col-span-5 bg-card-surface border border-cream-border rounded-xl p-5 sm:p-8 flex flex-col gap-4 sm:gap-5 shadow-sm h-full">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-headline-md text-ink-dark">Delivery slots</h2>
            <span className="inline-flex items-center rounded-full bg-meadow-green text-light-on-fresh px-3.5 py-0.5 sm:py-1 font-label text-label-md">
              Lahore
            </span>
          </div>

          <div className="flex flex-col gap-3 sm:gap-4">
            <div className="bg-vanilla-cream border border-cream-border rounded-lg p-4 sm:p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Sun className="size-6 text-pail-blue shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-display text-title-lg text-ink-dark">Morning</p>
                  <p className="font-body text-body-md text-ink-muted tabular-nums">
                    7:00 – 10:00 AM
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-honey-gold text-ink-dark px-3 sm:px-3.5 py-0.5 sm:py-1 font-label text-label-md">
                Daily
              </span>
            </div>

            <div className="bg-vanilla-cream border border-cream-border rounded-lg p-4 sm:p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Moon className="size-6 text-pail-blue shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-display text-title-lg text-ink-dark">Evening</p>
                  <p className="font-body text-body-md text-ink-muted tabular-nums">
                    5:00 – 8:00 PM
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-honey-gold text-ink-dark px-3 sm:px-3.5 py-0.5 sm:py-1 font-label text-label-md">
                Daily
              </span>
            </div>
          </div>
          <p className="font-body text-sm text-ink-muted">
            Demo slot schedule; final cut-offs and capacity will be confirmed at launch.
          </p>
        </div>

        {/* Comparison Card */}
        <div className="lg:col-span-7 bg-card-surface border border-cream-border rounded-xl p-5 sm:p-8 flex flex-col gap-4 sm:gap-5 shadow-sm h-full">
          <h2 className="font-display text-headline-md text-ink-dark">
            Where each product travels
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full items-stretch">
            <div className="bg-vanilla-cream border-2 border-meadow-green rounded-lg p-4 sm:p-5 flex flex-col gap-2 sm:gap-3">
              <span className="inline-flex self-start rounded-full bg-meadow-green text-light-on-fresh px-3.5 py-0.5 sm:py-1 font-label text-label-md">
                Cold-chain
              </span>
              <h3 className="font-label text-label-lg text-ink-dark">
                Lahore cold-chain (Fresh Cream, Butter)
              </h3>
              <p className="font-body text-body-md text-ink-dark">
                Delivered chilled at 2–4°C in Morning or Evening slots across Lahore.
              </p>
            </div>

            <div className="bg-honey-tint border border-honey-gold rounded-lg p-4 sm:p-5 flex flex-col gap-2 sm:gap-3">
              <span className="inline-flex self-start rounded-full bg-honey-gold text-ink-dark px-3.5 py-0.5 sm:py-1 font-label text-label-md">
                4 cities
              </span>
              <h3 className="font-label text-label-lg text-ink-dark">
                4-city shipping (Desi Ghee, Honey)
              </h3>
              <p className="font-body text-body-md text-ink-dark">
                Pantry-safe jars shipped to Lahore, Islamabad, Rawalpindi, and Karachi in
                cushioned packaging.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* "IF SOMETHING ARRIVES WARM" CARD */}
      <section className="bg-vanilla-cream border-2 border-honey-gold rounded-xl p-5 sm:p-8 flex flex-col gap-4 sm:gap-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="size-7 text-pail-blue shrink-0" aria-hidden="true" />
            <h2 className="font-display text-headline-md text-ink-dark">
              If something arrives warm
            </h2>
          </div>
          <span className="rounded-full bg-pail-blue text-light-on-primary px-4 py-1.5 font-label text-label-md">
            Zero-fuss replacement
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-card-surface border border-cream-border rounded-lg p-4 sm:p-5 flex flex-col gap-2">
            <span className="font-label text-label-md text-pail-blue tabular-nums">Step 1</span>
            <p className="font-body text-body-md text-ink-dark">
              Message us on WhatsApp within [CONFIRM] hours of delivery.
            </p>
          </div>

          <div className="bg-card-surface border border-cream-border rounded-lg p-4 sm:p-5 flex flex-col gap-2">
            <span className="font-label text-label-md text-pail-blue tabular-nums">Step 2</span>
            <p className="font-body text-body-md text-ink-dark">
              Share a quick photo of the tub and batch sticker [CONFIRM].
            </p>
          </div>

          <div className="bg-card-surface border border-cream-border rounded-lg p-4 sm:p-5 flex flex-col gap-2">
            <span className="font-label text-label-md text-pail-blue tabular-nums">Step 3</span>
            <p className="font-body text-body-md text-ink-dark">
              We send a chilled replacement on the next Lahore slot or refund you in full.
            </p>
          </div>
        </div>
      </section>

      {/* SHORT FAQ ACCORDION */}
      <section className="bg-card-surface border border-cream-border rounded-xl p-5 sm:p-8 flex flex-col gap-4 sm:gap-5 shadow-sm">
        <h2 className="font-display text-headline-md text-ink-dark">Cold-chain FAQs</h2>

        <div className="flex flex-col gap-3">
          <details open className="bg-canvas-bg border border-cream-border rounded-lg p-4 sm:p-5">
            <summary className="font-display text-title-lg text-ink-dark cursor-pointer list-none flex items-center justify-between gap-4">
              <span>Why are Fresh Cream and Butter only in Lahore?</span>
              <ChevronDown className="size-5 text-pail-blue shrink-0" aria-hidden="true" />
            </summary>
            <p className="font-body text-body-md text-ink-muted pt-3">
              Both travel without preservatives at 2–4°C, so we deliver them only where our own
              chilled riders operate.
            </p>
          </details>

          <details className="bg-canvas-bg border border-cream-border rounded-lg p-4 sm:p-5">
            <summary className="font-display text-title-lg text-ink-dark cursor-pointer list-none flex items-center justify-between gap-4">
              <span>Do you use ice packs in the delivery bag?</span>
              <ChevronDown className="size-5 text-pail-blue shrink-0" aria-hidden="true" />
            </summary>
            <p className="font-body text-body-md text-ink-muted pt-3">
              Yes—every chilled bag carries pre-frozen gel packs to hold 2–4°C from dispatch to
              your doorstep.
            </p>
          </details>

          <details className="bg-canvas-bg border border-cream-border rounded-lg p-4 sm:p-5">
            <summary className="font-display text-title-lg text-ink-dark cursor-pointer list-none flex items-center justify-between gap-4">
              <span>Can I change my slot after ordering?</span>
              <ChevronDown className="size-5 text-pail-blue shrink-0" aria-hidden="true" />
            </summary>
            <p className="font-body text-body-md text-ink-muted pt-3">
              Ping us on WhatsApp with your order number before dispatch cut-off and we will move
              you to Morning or Evening.
            </p>
          </details>
        </div>
      </section>
    </main>
  );
}
