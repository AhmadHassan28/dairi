import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { MalaiHeroLargeSvg } from "@/components/brand/MalaiIllustrations";
import { mockProducts } from "@/data/mock";

export default function MeetMalaiPage() {
  return (
    <main
      id="top"
      className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12 py-10 sm:py-12 flex flex-col gap-12 sm:gap-16"
    >
      {/* 01 MEET MALAI: HERO BLOB PANEL */}
      <section className="relative bg-pail-blue text-light-on-primary rounded-xl p-7 sm:p-12 overflow-hidden">
        <div
          className="hidden md:block absolute -left-1 top-1/2 -translate-y-1/2 w-5 h-10 bg-canvas-bg rounded-r-full"
          aria-hidden="true"
        />
        <div
          className="hidden md:block absolute -right-1 top-1/2 -translate-y-1/2 w-5 h-10 bg-canvas-bg rounded-l-full"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
          <div className="lg:col-span-7 flex flex-col items-start gap-5">
            <span className="font-display text-display-lg-mobile sm:text-display-lg text-honey-gold tabular-nums">
              01
            </span>
            <h1 className="font-display text-display-xl-mobile sm:text-display-xl text-light-on-primary">
              Meet Malai
            </h1>
            <p className="font-body text-body-lg text-vanilla-cream max-w-xl">
              Dairi&apos;s chubby calf and chief taster.
            </p>

            {/* Speech Bubble */}
            <div className="relative bg-vanilla-cream text-ink-dark rounded-xl p-6 max-w-xl border-2 border-honey-gold shadow-sm">
              <p className="font-display text-title-lg text-ink-dark">
                “Main Malai hoon. Mujhse pooche baghair kuch fridge mein mat rakhna.”
              </p>
              <div
                className="hidden lg:block absolute -right-3 top-8 w-5 h-5 bg-vanilla-cream border-t-2 border-r-2 border-honey-gold rotate-45"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div
              className="w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center"
              aria-label="Large illustration of Malai the calf"
            >
              <MalaiHeroLargeSvg />
            </div>
          </div>
        </div>
      </section>

      {/* 02 MALAI'S HABITS: 6 STICKER-STYLE CARDS */}
      <section className="flex flex-col gap-8">
        <div className="relative bg-pail-blue text-light-on-primary rounded-xl px-6 sm:px-8 py-5 inline-flex items-center gap-5 self-start overflow-hidden">
          <span className="font-display text-display-lg-mobile sm:text-display-lg text-honey-gold tabular-nums">
            02
          </span>
          <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-on-primary">
            Malai&apos;s Habits
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 items-stretch">
          <article className="bg-card-surface border border-cream-border rounded-lg p-4 sm:p-6 flex flex-row sm:flex-col items-center sm:items-start gap-4 shadow-sm h-full">
            <div className="w-12 h-12 sm:w-16 sm:h-16 shrink-0 rounded-full bg-vanilla-cream border border-cream-border flex items-center justify-center">
              <svg viewBox="0 0 80 80" fill="none" className="w-9 h-9 sm:w-12 sm:h-12" aria-hidden="true">
                <circle cx="40" cy="40" r="26" fill="#1B2AA8" stroke="#FFF3DC" strokeWidth="3" />
                <ellipse cx="40" cy="46" rx="13" ry="8" fill="#FFF3DC" />
                <circle cx="33" cy="33" r="3" fill="#FFF3DC" />
                <circle cx="47" cy="33" r="3" fill="#FFF3DC" />
                <circle cx="40" cy="18" r="4" fill="#F59E0B" />
              </svg>
            </div>
            <p className="font-display sm:font-body text-title-lg sm:text-title-md text-ink-dark">
              Sniffs every tub before it leaves
            </p>
          </article>

          <article className="bg-card-surface border border-cream-border rounded-lg p-4 sm:p-6 flex flex-row sm:flex-col items-center sm:items-start gap-4 shadow-sm h-full">
            <div className="w-12 h-12 sm:w-16 sm:h-16 shrink-0 rounded-full bg-vanilla-cream border border-cream-border flex items-center justify-center">
              <svg viewBox="0 0 80 80" fill="none" className="w-9 h-9 sm:w-12 sm:h-12" aria-hidden="true">
                <circle cx="40" cy="36" r="24" fill="#1B2AA8" stroke="#FFF3DC" strokeWidth="3" />
                <path
                  d="M32 54H48L51 64H29L32 54Z"
                  fill="#F59E0B"
                  stroke="#FFF3DC"
                  strokeWidth="2"
                />
                <circle cx="40" cy="67" r="3" fill="#F59E0B" />
              </svg>
            </div>
            <p className="font-display sm:font-body text-title-lg sm:text-title-md text-ink-dark">
              Rings her bell when a jar is ready
            </p>
          </article>

          <article className="bg-card-surface border border-cream-border rounded-lg p-4 sm:p-6 flex flex-row sm:flex-col items-center sm:items-start gap-4 shadow-sm h-full">
            <div className="w-12 h-12 sm:w-16 sm:h-16 shrink-0 rounded-full bg-vanilla-cream border border-cream-border flex items-center justify-center">
              <svg viewBox="0 0 80 80" fill="none" className="w-9 h-9 sm:w-12 sm:h-12" aria-hidden="true">
                <circle cx="40" cy="40" r="26" fill="#1B2AA8" stroke="#FFF3DC" strokeWidth="3" />
                <path
                  d="M30 34L36 37M50 34L44 37"
                  stroke="#FFF3DC"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M33 50C37 46 43 46 47 50"
                  stroke="#F59E0B"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <p className="font-display sm:font-body text-title-lg sm:text-title-md text-ink-dark">Sulks if the lid is left open</p>
          </article>

          <article className="bg-card-surface border border-cream-border rounded-lg p-4 sm:p-6 flex flex-row sm:flex-col items-center sm:items-start gap-4 shadow-sm h-full">
            <div className="w-12 h-12 sm:w-16 sm:h-16 shrink-0 rounded-full bg-vanilla-cream border border-cream-border flex items-center justify-center">
              <svg viewBox="0 0 80 80" fill="none" className="w-9 h-9 sm:w-12 sm:h-12" aria-hidden="true">
                <circle cx="40" cy="40" r="26" fill="#1B2AA8" stroke="#FFF3DC" strokeWidth="3" />
                <path d="M38 14C38 24 34 30 40 30C46 30 42 24 42 14Z" fill="#F59E0B" />
                <ellipse cx="40" cy="48" rx="13" ry="8" fill="#FFF3DC" />
              </svg>
            </div>
            <p className="font-display sm:font-body text-title-lg sm:text-title-md text-ink-dark">
              Steals the first spoonful of honey
            </p>
          </article>

          <article className="bg-card-surface border border-cream-border rounded-lg p-4 sm:p-6 flex flex-row sm:flex-col items-center sm:items-start gap-4 shadow-sm h-full">
            <div className="w-12 h-12 sm:w-16 sm:h-16 shrink-0 rounded-full bg-vanilla-cream border border-cream-border flex items-center justify-center">
              <svg viewBox="0 0 80 80" fill="none" className="w-9 h-9 sm:w-12 sm:h-12" aria-hidden="true">
                <circle cx="40" cy="40" r="26" fill="#1B2AA8" stroke="#FFF3DC" strokeWidth="3" />
                <path
                  d="M29 36C32 39 36 39 38 36M42 36C44 39 48 39 51 36"
                  stroke="#FFF3DC"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="56" cy="24" r="5" fill="#F59E0B" />
              </svg>
            </div>
            <p className="font-display sm:font-body text-title-lg sm:text-title-md text-ink-dark">Naps next to the cold box</p>
          </article>

          <article className="bg-card-surface border border-cream-border rounded-lg p-4 sm:p-6 flex flex-row sm:flex-col items-center sm:items-start gap-4 shadow-sm h-full">
            <div className="w-12 h-12 sm:w-16 sm:h-16 shrink-0 rounded-full bg-vanilla-cream border border-cream-border flex items-center justify-center">
              <svg viewBox="0 0 80 80" fill="none" className="w-9 h-9 sm:w-12 sm:h-12" aria-hidden="true">
                <circle cx="40" cy="40" r="26" fill="#1B2AA8" stroke="#FFF3DC" strokeWidth="3" />
                <circle cx="33" cy="34" r="3" fill="#FFF3DC" />
                <circle cx="47" cy="34" r="3" fill="#FFF3DC" />
                <path
                  d="M32 48C37 53 43 53 48 48"
                  stroke="#F59E0B"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <p className="font-display sm:font-body text-title-lg sm:text-title-md text-ink-dark">Only trusts a warm roti</p>
          </article>
        </div>
      </section>

      {/* 03 WHY A CALF?: DEEP BLUE STAGE PANEL */}
      <section className="relative bg-deep-blue text-light-on-primary rounded-xl p-7 sm:p-12 overflow-hidden">
        <div
          className="hidden md:block absolute -left-1 top-1/2 -translate-y-1/2 w-5 h-10 bg-canvas-bg rounded-r-full"
          aria-hidden="true"
        />
        <div
          className="hidden md:block absolute -right-1 top-1/2 -translate-y-1/2 w-5 h-10 bg-canvas-bg rounded-l-full"
          aria-hidden="true"
        />

        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-5">
            <span className="font-display text-display-lg-mobile sm:text-display-lg text-honey-gold tabular-nums">
              03
            </span>
            <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-on-primary">
              Why a calf?
            </h2>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              ["01", "Born on the farm, not in a boardroom."],
              ["02", "Knows real cream from a mile away."],
              ["03", "Her gold bell rings only for fresh batches."],
              ["04", "Refuses to ride in anything warmer than 4°C."],
              ["05", "Honest face, zero marketing fluff."],
              ["06", "Makes your morning paratha feel like Sunday."],
            ].map(([num, text]) => (
              <li key={num} className="bg-pail-blue rounded-lg p-6 flex items-start gap-4">
                <span className="font-display text-headline-md text-honey-gold tabular-nums">
                  {num}
                </span>
                <p className="font-body text-body-lg text-vanilla-cream">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 04 THE DAIRI WAY: WARM, CHEEKY, HONEST */}
      <section className="flex flex-col gap-8">
        <div className="relative bg-pail-blue text-light-on-primary rounded-xl px-6 sm:px-8 py-5 inline-flex items-center gap-5 self-start">
          <span className="font-display text-display-lg-mobile sm:text-display-lg text-honey-gold tabular-nums">
            04
          </span>
          <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-on-primary">
            The Dairi Way
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {[
            ["Warm", "“Like a neighbour dropping off fresh makkhan before breakfast.”"],
            ["Cheeky", "“We take cold-chain seriously, ourselves a little less.”"],
            ["Honest", "“Lahore gets chilled dairy; four cities get pantry jars. No guesswork.”"],
          ].map(([label, quote]) => (
            <article
              key={label}
              className="bg-card-surface border border-cream-border rounded-xl p-7 flex flex-col gap-3 shadow-sm h-full"
            >
              <span className="inline-flex self-start rounded-full bg-honey-gold text-ink-dark px-4 py-1 font-label text-label-md">
                {label}
              </span>
              <p className="font-display text-title-lg text-ink-dark">{quote}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 05 MALAI APPROVED: STAMP + 5 PRODUCTS */}
      <section className="bg-vanilla-cream border border-cream-border rounded-xl p-7 sm:p-10 flex flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="font-display text-display-lg-mobile sm:text-display-lg text-pail-blue tabular-nums">
              05
            </span>
            <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-ink-dark">
              Malai Approved
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-pail-blue text-light-on-primary px-5 py-2.5 font-label text-label-lg">
            <BadgeCheck className="size-5 text-honey-gold" aria-hidden="true" />
            <span>Malai approved stamp</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 items-stretch">
          {mockProducts.map((p) => (
            <Link
              key={p.id}
              href={`/product/${p.slug}`}
              className="text-left bg-card-surface border border-cream-border rounded-lg p-3 md:p-4 flex flex-row md:flex-col items-center md:items-stretch gap-3 h-full hover:-translate-y-1 transition-transform"
            >
              <div className="relative w-16 h-16 md:w-full md:h-36 shrink-0 rounded-md overflow-hidden bg-vanilla-cream">
                <Image
                  src={p.imageSrc}
                  alt={p.imageAlt}
                  fill
                  sizes="(max-width: 768px) 64px, 220px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-display md:font-body text-title-lg md:text-title-md text-ink-dark">
                  {p.name}
                </h3>
                <p className="font-body text-body-md text-ink-muted">{p.malaiQuote}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 06 CTA: GOLD BLOB BANNER */}
      <section className="relative bg-honey-gold text-ink-dark rounded-xl p-7 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 overflow-hidden">
        <div
          className="hidden md:block absolute -left-1 top-1/2 -translate-y-1/2 w-5 h-10 bg-canvas-bg rounded-r-full"
          aria-hidden="true"
        />
        <div
          className="hidden md:block absolute -right-1 top-1/2 -translate-y-1/2 w-5 h-10 bg-canvas-bg rounded-l-full"
          aria-hidden="true"
        />

        <div className="flex items-center gap-5 sm:gap-6">
          <span className="font-display text-display-lg-mobile sm:text-display-lg text-ink-dark tabular-nums">
            06
          </span>
          <div className="flex flex-col gap-1">
            <h2 className="font-display text-display-lg-mobile sm:text-display-lg text-ink-dark">
              Ready to order?
            </h2>
            <p className="font-body text-body-lg text-ink-dark">
              Malai has already packed the cold box.
            </p>
          </div>
        </div>

        <Link
          href="/search"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-pail-blue text-light-on-primary px-8 py-4 font-label text-label-lg hover:bg-deep-blue transition-colors"
        >
          <span>Shop all</span>
          <ArrowRight className="size-5" aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
