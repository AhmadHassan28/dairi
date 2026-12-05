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
          <Link key={category.slug} href={`/category/${category.slug}`} className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-vanilla-cream shadow-soft">
            <Image src={category.imageSrc} alt={category.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 280px" className="object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-pail-blue/80 via-transparent to-transparent" />
            <span className="absolute left-3 top-3 rounded-full bg-honey-gold px-3 py-1 text-sm font-bold text-ink">{category.name}</span>
            <span className="absolute bottom-4 left-4 font-display text-xl font-semibold text-white sm:text-2xl">{category.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
