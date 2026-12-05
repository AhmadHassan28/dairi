import Link from "next/link";
import { siteConfig } from "@/config/site";

export function WhatsAppBanner() {
  return (
    <section className="bg-vanilla-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-6 rounded-3xl bg-pail-blue px-6 py-10 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-base font-semibold uppercase tracking-[0.18em] text-honey-gold">For tables big and small</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-white">Planning a bulk or gift order?</h2>
            <p className="mt-3 leading-7 text-white">WhatsApp ordering for bulk and gift enquiries.</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-base font-semibold text-white">WhatsApp: {siteConfig.whatsapp}</span>
            <Link href="#whatsapp-order" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-honey-gold px-6 py-2 text-base font-semibold text-ink transition hover:brightness-95">Start an enquiry</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
