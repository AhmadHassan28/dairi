import Image from "next/image";
import Link from "next/link";
import { mockCategories } from "@/data/mock";

const CATEGORY_CARDS = [
  {
    slug: "fresh-cream",
    ribbon: "Fresh Cream",
    title: "Fresh Cream",
    subtitle: "Thick malai, Lahore morning drop",
    imageSrc: mockCategories[0].imageSrc,
  },
  {
    slug: "artisan-butter",
    ribbon: "Artisan Butter",
    title: "Artisan Butter",
    subtitle: "Unsalted or lightly salted",
    imageSrc: mockCategories[1].imageSrc,
  },
  {
    slug: "desi-ghee",
    ribbon: "Desi Ghee",
    title: "Desi Ghee",
    subtitle: "Slow-simmered golden danedar",
    imageSrc: mockCategories[2].imageSrc,
  },
  {
    slug: "raw-honey",
    ribbon: "Sidr & Wildflower",
    title: "Raw Honey",
    subtitle: "Sidr & Wildflower harvests",
    imageSrc: mockCategories[3].imageSrc,
  },
] as const;

export function CategoryGrid() {
  return (
    <section
      id="categories"
      className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16"
    >
      <div className="flex flex-wrap items-center justify-between gap-6 mb-10">
        <div className="relative inline-flex items-center gap-5 sm:gap-6 bg-pail-blue text-light-on-primary rounded-xl px-6 sm:px-8 py-4 sm:py-5">
          <div
            className="absolute -left-1 top-1/2 -translate-y-1/2 w-3.5 h-6 bg-canvas-bg rounded-r-full"
            aria-hidden="true"
          />
          <div
            className="absolute -right-1 top-1/2 -translate-y-1/2 w-3.5 h-6 bg-canvas-bg rounded-l-full"
            aria-hidden="true"
          />
          <span className="font-display text-display-lg-mobile sm:text-display-lg text-honey-gold tabular-nums">
            01
          </span>
          <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-on-primary uppercase tracking-tight">
            Shop by Category
          </h2>
        </div>

        <Link
          href="/search"
          className="font-label text-label-lg text-pail-blue hover:underline underline-offset-4"
        >
          Explore all 5 jars &amp; tubs →
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-stretch">
        {CATEGORY_CARDS.map((card) => (
          <Link
            key={card.slug}
            href={`/category/${card.slug}`}
            className="group text-left relative bg-card-surface border border-cream-border rounded-lg p-3 sm:p-4 flex flex-col gap-3 sm:gap-4 shadow-sm transition-transform hover:-translate-y-1"
          >
            <div className="relative bg-vanilla-cream rounded-md overflow-hidden aspect-square w-full">
              <Image
                src={card.imageSrc}
                alt={card.title}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 300px"
                className="object-cover"
              />
              <div className="absolute top-3 -left-1 bg-honey-gold text-ink-dark px-3 sm:px-4 py-1 sm:py-1.5 rounded-r-full font-label text-sm sm:text-label-md shadow-sm">
                {card.ribbon}
              </div>
            </div>
            <div className="px-1 flex flex-col gap-1">
              <h3 className="font-headline text-title-md sm:text-title-lg text-ink-dark">
                {card.title}
              </h3>
              <p className="font-body text-sm sm:text-body-md text-ink-muted">
                {card.subtitle}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
