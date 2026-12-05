"use client";

import { MessageCircle } from "lucide-react";
import { useStoreUi } from "@/components/layout/StoreUiProvider";

export function WhatsAppBanner() {
  const { setWhatsAppOpen } = useStoreUi();

  return (
    <section
      id="whatsapp-banner"
      className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12 py-12"
    >
      <div className="relative bg-honey-gold text-ink-dark rounded-xl p-7 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div
          className="hidden md:block absolute -left-1 top-1/2 -translate-y-1/2 w-6 h-10 bg-canvas-bg rounded-r-full"
          aria-hidden="true"
        />
        <div
          className="hidden md:block absolute -right-1 top-1/2 -translate-y-1/2 w-6 h-10 bg-canvas-bg rounded-l-full"
          aria-hidden="true"
        />

        <div className="flex items-start gap-5 sm:gap-6">
          <span className="font-display text-display-lg-mobile sm:text-display-xl text-ink-dark tabular-nums leading-none">
            05
          </span>
          <div className="flex flex-col gap-2">
            <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-ink-dark uppercase tracking-tight">
              Order on WhatsApp
            </h2>
            <p className="font-body text-body-lg text-ink-dark max-w-xl">
              Planning a dawat, wedding gift hamper, or bulk kitchen order? Message our Lahore
              dispatch desk directly.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setWhatsAppOpen(true)}
          className="inline-flex items-center gap-3 shrink-0 rounded-full bg-pail-blue text-light-on-primary px-8 py-4 font-label text-label-lg hover:bg-deep-blue transition-colors"
        >
          <MessageCircle className="size-5" aria-hidden="true" />
          <span>Chat on WhatsApp</span>
        </button>
      </div>
    </section>
  );
}
