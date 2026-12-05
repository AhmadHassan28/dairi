import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";

export function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
      <div className="relative grid gap-8 overflow-hidden rounded-[1.75rem] bg-pail-blue px-6 py-9 text-white shadow-soft sm:px-10 sm:py-12 lg:grid-cols-2 lg:items-center lg:px-14 lg:py-14">
        <div aria-hidden="true" className="absolute -bottom-8 start-12 h-12 w-28 rotate-2 bg-honey-gold [clip-path:polygon(0_0,100%_0,88%_38%,75%_100%,60%_38%,45%_80%,29%_38%,12%_100%)]" />
        <div className="flex flex-col items-start">
          <Link href="/about" className="mb-4 inline-flex rounded-full bg-honey-gold px-4 py-2 text-sm font-semibold text-ink transition hover:bg-vanilla-cream">Meet Malai · Dairi’s kitchen guide</Link>
          <h1 className="max-w-lg font-display text-4xl font-semibold leading-tight sm:text-6xl">
            Makkhan lagao, zindagi banao.
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-vanilla-cream sm:text-lg">
            Fresh cream, cultured butter, desi ghee and raw honey for the everyday table.
          </p>
          <div className="mt-7">
            <Link href="/search" className="inline-flex min-h-12 items-center justify-center rounded-full bg-honey-gold px-7 py-3 text-base font-semibold text-ink transition hover:bg-vanilla-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Order Fresh Today
            </Link>
            <Link href="/how-we-keep-it-fresh" className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-vanilla-cream px-6 py-3 text-base font-semibold text-vanilla-cream transition hover:bg-vanilla-cream hover:text-ink">How we keep it cold</Link>
          </div>
          <ul aria-label="Delivery and product information" className="mt-7 grid w-full gap-3 text-base sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            <li className="flex items-center gap-2"><Check aria-hidden="true" className="size-5 shrink-0 text-honey-gold" /><span>2–4°C chilled dairy</span></li>
            <li className="flex items-center gap-2"><Check aria-hidden="true" className="size-5 shrink-0 text-honey-gold" /><span>Ghee & honey in 4 cities</span></li>
            <li className="flex items-center gap-2"><Check aria-hidden="true" className="size-5 shrink-0 text-honey-gold" /><span>Batch details shown</span></li>
          </ul>
        </div>
        <div className="relative mx-auto flex min-h-[18rem] w-full max-w-xl items-center justify-center sm:min-h-[25rem]">
          <div aria-hidden="true" className="absolute size-[min(88vw,24rem)] rounded-full bg-vanilla-cream sm:size-[min(65vw,27rem)]" />
          <div className="relative z-10 w-[78%] overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-soft sm:w-[72%]">
            <div className="relative aspect-[4/3]">
              <Image src="/images/wildflower-honey.png" alt="Dairi Wildflower Honey" fill priority sizes="(max-width: 1024px) 75vw, 480px" className="object-cover" />
            </div>
          </div>
          <div className="absolute bottom-3 start-0 z-20 size-24 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-soft sm:bottom-5 sm:start-2 sm:size-32">
            <Image src="/images/butter.png" alt="Dairi butter" fill sizes="128px" className="object-contain p-1" />
          </div>
          <div className="absolute end-0 top-4 z-20 size-20 overflow-hidden rounded-full border-4 border-white bg-white shadow-soft sm:end-2 sm:top-7 sm:size-28">
            <Image src="/images/sidr-honey.png" alt="Dairi Sidr Honey" fill sizes="112px" className="object-cover" />
          </div>
          <div aria-label="Malai, the Dairi calf mascot" role="img" className="absolute -end-1 -top-2 z-30 flex size-24 items-center justify-center rounded-full border-4 border-white bg-honey-gold shadow-soft sm:-end-2 sm:-top-1 sm:size-28">
            <svg aria-hidden="true" viewBox="0 0 100 100" className="size-14 sm:size-16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M24 35C14 24 8 30 13 43L24 50M76 35C86 24 92 30 87 43L76 50M33 28C31 17 39 14 43 28M67 28C69 17 61 14 57 28" fill="var(--color-vanilla-cream)" stroke="var(--color-pail-blue)" strokeWidth="4" strokeLinejoin="round" />
              <path d="M24 43C24 30 36 24 50 24C64 24 76 30 76 43V61C76 76 65 83 50 83C35 83 24 76 24 61V43Z" fill="var(--color-vanilla-cream)" stroke="var(--color-pail-blue)" strokeWidth="4" />
              <circle cx="39" cy="49" r="3.5" fill="var(--color-pail-blue)" /><circle cx="61" cy="49" r="3.5" fill="var(--color-pail-blue)" />
              <ellipse cx="50" cy="65" rx="15" ry="10" fill="var(--color-honey-gold)" stroke="var(--color-pail-blue)" strokeWidth="3" />
              <circle cx="45" cy="64" r="2" fill="var(--color-pail-blue)" /><circle cx="55" cy="64" r="2" fill="var(--color-pail-blue)" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
