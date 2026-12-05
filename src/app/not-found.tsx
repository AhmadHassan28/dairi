import Link from "next/link";
import { MalaiMagnifyingGlassSvg } from "@/components/brand/MalaiIllustrations";

export default function NotFound() {
  return (
    <main className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12 py-16">
      <div className="bg-card-surface border border-cream-border rounded-xl p-8 sm:p-12 flex flex-col items-center text-center gap-5 shadow-sm max-w-2xl mx-auto">
        <div
          className="w-44 h-44 flex items-center justify-center"
          aria-label="Malai the calf holding a magnifying glass"
        >
          <MalaiMagnifyingGlassSvg />
        </div>
        <h1 className="font-display text-headline-lg-mobile sm:text-headline-lg text-ink-dark">
          Arrey, yeh page nahi mila!
        </h1>
        <p className="font-body text-body-lg text-ink-muted max-w-md">
          Malai checked the whole pantry and couldn&apos;t find that page.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-full bg-honey-gold text-ink-dark px-8 py-3.5 font-label text-label-lg hover:scale-[1.02] transition-transform"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
