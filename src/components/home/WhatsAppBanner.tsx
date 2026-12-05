import Link from "next/link";

export function WhatsAppBanner() {
  return (
    <section className="bg-vanilla-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-6 rounded-3xl bg-pail-blue px-6 py-10 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-honey-gold">For tables big and small</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-white">Planning a bulk or gift order?</h2>
            <p className="mt-3 leading-7 text-white/75">WhatsApp ordering details are coming soon. Use this space for the confirmed contact channel.</p>
          </div>
          <Link href="#whatsapp-order" className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-honey-gold px-5 py-2 text-sm font-semibold text-pail-blue transition hover:bg-honey-gold/90">Start an enquiry</Link>
        </div>
      </div>
    </section>
  );
}
