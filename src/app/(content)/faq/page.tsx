import Accordion from "@/components/ui/Accordion";

export default function FaqPage() {
  return <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12"><section className="rounded-2xl bg-pail-blue p-6 text-white sm:p-10"><p className="text-base font-semibold uppercase tracking-[0.18em] text-honey-gold">Help</p><h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">Questions, answered clearly.</h1><p className="mt-4 max-w-2xl leading-7 text-vanilla-cream">Delivery, storage and ordering information for Dairi customers.</p></section><div className="mt-8 space-y-3"><Accordion title="Where can Fresh Cream and Butter be delivered?"><p>Fresh Cream and Butter require cold-chain delivery and are currently available only in Lahore.</p></Accordion><Accordion title="Where can Ghee and Honey be delivered?"><p>Ghee and Honey are available in Lahore, Islamabad, Rawalpindi and Karachi.</p></Accordion><Accordion title="What is the delivery fee?"><p>A flat PKR 300 delivery fee applies to every order.</p></Accordion><Accordion title="Can infants have honey?"><p>Do not feed honey to infants under 12 months.</p></Accordion></div></main>;
}

