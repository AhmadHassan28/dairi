import Link from "next/link";
import { notFound } from "next/navigation";

type PolicySlug = "delivery" | "replacement" | "privacy" | "terms";
type PolicySection = { heading: string; body: string };
type Policy = { eyebrow: string; title: string; intro: string; sections: PolicySection[] };

const POLICIES: Record<PolicySlug, Policy> = {
  delivery: {
    eyebrow: "POLICY 01",
    title: "Delivery policy",
    intro: "We keep delivery information simple and visible so you can choose products that suit your city and your kitchen.",
    sections: [
      { heading: "Where we deliver", body: "Fresh Cream and Butter are available through Lahore cold-chain delivery. Pure Desi Ghee, Sidr Honey, and Wildflower Honey are available in Lahore, Islamabad, Rawalpindi, and Karachi." },
      { heading: "Delivery fee", body: "A flat PKR 300 delivery fee is added to every order. The fee is shown separately in your cart, checkout, and order confirmation." },
      { heading: "Lahore slots", body: "Chilled orders use the available Morning (7:00–10:00 AM) or Evening (5:00–8:00 PM) slot. Final cut-off times and slot capacity are demo values until confirmed for launch. TODO: publish the approved cut-offs and capacity." },
      { heading: "Address and contact details", body: "TODO: add the verified dispatch address, delivery coverage notes, and dispatch contact details before publishing this policy as final legal copy." },
    ],
  },
  replacement: {
    eyebrow: "POLICY 02",
    title: "Replacement policy",
    intro: "If a chilled product arrives warm or damaged, please keep the product and contact us so the order can be reviewed.",
    sections: [
      { heading: "Chilled products", body: "Fresh Cream and Butter should be refrigerated at 2–4°C immediately on arrival. If either product arrives warm or damaged, send a photo of the product and batch label through WhatsApp." },
      { heading: "Claim window", body: "TODO: confirm the exact number of hours after delivery in which a replacement claim must be reported." },
      { heading: "Review and resolution", body: "After the order is reviewed, Dairi may arrange a chilled replacement on an available Lahore slot. TODO: approve the final replacement, refund, and exception wording before launch." },
      { heading: "What to share", body: "Please include your order number, a clear photo, and the batch label where possible. Do not discard the item until the dispatch team responds." },
    ],
  },
  privacy: {
    eyebrow: "POLICY 03",
    title: "Privacy policy",
    intro: "This page explains the information the storefront is designed to collect for an order and customer support.",
    sections: [
      { heading: "Information used for an order", body: "The checkout flow may ask for your name, phone number, delivery city, delivery address, order details, and payment selection so the order can be prepared and delivered." },
      { heading: "Support messages", body: "Messages sent through the contact form or WhatsApp are intended for customer support and order assistance. TODO: confirm the approved retention period and the production support workflow." },
      { heading: "Payments and receipts", body: "Bank transfer / Raast receipt handling is currently a stub. TODO: add the verified storage, access, deletion, and retention rules before accepting real receipts." },
      { heading: "Final legal text", body: "TODO: replace this draft with the approved privacy policy, including data rights, processors, cookies, security measures, and a privacy contact." },
    ],
  },
  terms: {
    eyebrow: "POLICY 04",
    title: "Terms of service",
    intro: "These draft terms describe the basic storefront flow. They are not final legal terms until reviewed and approved.",
    sections: [
      { heading: "Product information", body: "Product prices, batch details, availability, and delivery eligibility are shown as part of the ordering flow. Demo prices and batch records must be replaced with verified launch data." },
      { heading: "Orders", body: "An order is subject to product availability, delivery eligibility, address verification, and payment confirmation where applicable. Bank transfer / Raast orders remain pending until verified." },
      { heading: "Storage and allergens", body: "Please follow the storage instructions shown with each product. TODO: approve the final allergen, storage, shelf-life, and product-claim wording." },
      { heading: "Final legal text", body: "TODO: replace this draft with approved terms covering cancellations, substitutions, returns, replacements, payment, liability, governing law, and dispute contact details." },
    ],
  },
};

const isPolicySlug = (slug: string): slug is PolicySlug => slug in POLICIES;

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isPolicySlug(slug)) notFound();
  const policy = POLICIES[slug];

  return (
    <main id="top" className="mx-auto flex max-w-[1100px] flex-col gap-8 px-4 py-8 sm:gap-10 sm:px-6 sm:py-12 lg:px-12">
      <section className="relative overflow-hidden rounded-xl bg-pail-blue p-7 text-light-on-primary sm:p-12">
        <div className="absolute -left-1 top-1/2 hidden h-10 w-5 -translate-y-1/2 rounded-r-full bg-canvas-bg md:block" aria-hidden="true" />
        <div className="absolute -right-1 top-1/2 hidden h-10 w-5 -translate-y-1/2 rounded-l-full bg-canvas-bg md:block" aria-hidden="true" />
        <p className="font-label text-label-lg text-honey-gold">{policy.eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-display text-display-xl-mobile text-light-on-primary sm:text-display-xl">{policy.title}</h1>
        <p className="mt-4 max-w-2xl font-body text-body-lg text-vanilla-cream">{policy.intro}</p>
      </section>
      <section className="grid gap-5 sm:gap-6">
        {policy.sections.map((section) => (
          <article key={section.heading} className="rounded-xl border border-cream-border bg-card-surface p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-headline-md text-ink-dark">{section.heading}</h2>
            <p className="mt-3 whitespace-pre-line font-body text-body-md leading-7 text-ink-muted">{section.body}</p>
          </article>
        ))}
      </section>
      <div className="flex flex-wrap gap-3 font-label text-label-md">
        <Link href="/faq" className="rounded-full bg-pail-blue px-5 py-3 text-light-on-primary hover:bg-deep-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey-gold focus-visible:ring-offset-2">Read FAQs</Link>
        <Link href="/contact" className="rounded-full border border-pail-blue px-5 py-3 text-pail-blue hover:bg-vanilla-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey-gold focus-visible:ring-offset-2">Contact Dairi</Link>
      </div>
    </main>
  );
}

