import Image from "next/image";
import Link from "next/link";
import { MalaiPeekingSvg } from "@/components/brand/MalaiIllustrations";
import { HERO_GROUP_IMAGE } from "@/data/mock";

export function Hero() {
  return (
    <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12 pt-8 sm:pt-10 pb-14 sm:pb-16">
      <div className="relative bg-pail-blue rounded-xl p-6 sm:p-12 lg:p-16 text-light-on-primary overflow-visible">
        {/* Notched Blob Cut-outs */}
        <div
          className="hidden md:block absolute -left-1 top-16 w-8 h-8 bg-canvas-bg rounded-r-full"
          aria-hidden="true"
        />
        <div
          className="hidden md:block absolute -right-1 bottom-20 w-8 h-8 bg-canvas-bg rounded-l-full"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
          {/* Left: Headline, Support Text, Gold Pill CTA */}
          <div className="lg:col-span-6 min-w-0 flex flex-col items-start gap-5 sm:gap-6">
            <Link
              href="/meet-malai"
              className="inline-flex items-center gap-2 rounded-full bg-honey-gold text-ink-dark px-4 py-1.5 font-label text-sm sm:text-label-md hover:bg-vanilla-cream transition-colors"
            >
              Malai approved • Farm-to-Door
            </Link>

            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-light-on-primary text-balance">
              Makkhan lagao, zindagi banao.
            </h1>

            <p className="font-body text-body-md sm:text-body-lg text-vanilla-cream max-w-prose text-pretty">
              Fresh by morning, on your table by evening. Chilled dairy in Lahore, plus desi ghee
              and honey across 4 cities.
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1 sm:pt-2 w-full">
              <a
                href="#lahore-fresh"
                className="inline-flex items-center justify-center rounded-full bg-honey-gold text-ink-dark px-6 sm:px-8 py-3.5 sm:py-4 font-label text-label-lg transition-transform hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vanilla-cream"
              >
                Order Fresh Today
              </a>
              <a
                href="#cold-chain"
                className="inline-flex items-center justify-center rounded-full border-2 border-vanilla-cream text-vanilla-cream px-5 sm:px-7 py-3 sm:py-3.5 font-label text-label-lg hover:bg-vanilla-cream hover:text-ink-dark transition-colors"
              >
                How we keep it cold
              </a>
            </div>
          </div>

          {/* Right: Glossy Product Group Shot + Malai Calf Mascot Peeking */}
          <div className="lg:col-span-6 min-w-0 relative flex justify-center">
            <Link
              href="/meet-malai"
              className="absolute -top-7 sm:-top-10 right-0 sm:-right-2 z-20 w-24 h-24 sm:w-36 sm:h-36 hover:scale-105 transition-transform"
              aria-label="Meet Malai the Dairi calf mascot"
              title="Meet Malai"
            >
              <MalaiPeekingSvg className="w-full h-full drop-shadow-md" />
            </Link>

            <div className="relative z-10 w-full max-w-[540px] h-[240px] sm:h-[380px] rounded-lg overflow-hidden border-2 border-deep-blue bg-pail-blue">
              <Image
                src={HERO_GROUP_IMAGE}
                alt="Dairi fresh cream tub, butter block, desi ghee jar, and amber honey jar"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 540px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Honey Drip Accent Running Into the Next Section */}
        <div
          className="absolute left-10 sm:left-16 -bottom-9 z-20 pointer-events-none"
          aria-hidden="true"
        >
          <svg
            width="160"
            height="44"
            viewBox="0 0 160 44"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 0H160C148 0 144 10 138 16C132 22 126 12 118 12C110 12 108 38 98 38C88 38 88 14 78 14C68 14 64 26 56 26C48 26 44 10 34 10C24 10 20 30 12 30C4 30 4 0 0 0Z"
              fill="#F59E0B"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
