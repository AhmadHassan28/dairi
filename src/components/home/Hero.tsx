import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
      <div className="relative isolate min-h-[25rem] overflow-hidden rounded-3xl bg-pail-blue shadow-soft sm:min-h-[30rem]">
        <Image
          src="/images/hero-placeholder.svg"
          alt="Dairi dairy products and fresh greenery"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 1200px"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-pail-blue/95 via-pail-blue/75 to-transparent" />
        <div className="relative flex min-h-[25rem] max-w-xl flex-col justify-center px-6 py-12 sm:min-h-[30rem] sm:px-12">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-honey-gold">Made with care</p>
          <h1 className="max-w-lg font-display text-4xl font-semibold leading-tight text-white sm:text-6xl">
            Good food starts with good ingredients.
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-white/85 sm:text-lg">
            Fresh cream, cultured butter, desi ghee and raw honey for the everyday table.
          </p>
          <div className="mt-8">
            <Link href="/search" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-honey-gold px-6 py-3 text-sm font-semibold text-pail-blue transition hover:bg-honey-gold/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Order Fresh Today
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
