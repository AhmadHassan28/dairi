import Image from "next/image";
import Link from "next/link";

import { mockCategories } from "@/data/mock";

export function CategoryGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <div className="section-ribbon"><span className="font-display text-3xl font-semibold text-honey-gold">01</span><h2 className="font-display text-2xl font-semibold sm:text-3xl">Shop by category</h2></div>
        </div>
        <Link href="/search" className="hidden text-base font-semibold text-pail-blue underline decoration-honey-gold decoration-2 underline-offset-4 sm:block">Explore all 5 jars &amp; tubs →</Link>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {mockCategories.map((category) => (
          <Link key={category.slug} href={`/category/${category.slug}`} className="group rounded-2xl border border-border bg-surface p-3 shadow-soft transition hover:-translate-y-1 sm:p-4">
            <div className="relative aspect-square overflow-hidden rounded-xl bg-vanilla-cream">
              <Image src={category.imageSrc} alt={category.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 280px" className="object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute left-0 top-3 rounded-r-full bg-honey-gold px-3 py-1 text-sm font-bold text-ink">{category.name}</span>
            </div>
            <div className="px-1 pb-1 pt-3"><h3 className="font-display text-xl font-semibold text-ink">{category.name}</h3><p className="mt-1 text-base leading-6 text-ink-muted">{category.slug === "fresh-cream" ? "Thick malai, Lahore morning drop" : category.slug === "artisan-butter" ? "Unsalted or lightly salted" : category.slug === "desi-ghee" ? "Slow-simmered golden danedar" : "Sidr & Wildflower harvests"}</p></div>
          </Link>
        ))}
      </div>
    </section>
  );
}
