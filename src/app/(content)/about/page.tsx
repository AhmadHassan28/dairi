export default function AboutPage() {
  return <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
    <section className="relative overflow-hidden rounded-2xl bg-pail-blue p-6 text-white sm:p-10 lg:p-12">
      <div className="absolute -left-1 top-1/2 size-10 -translate-y-1/2 rounded-r-full bg-canvas" aria-hidden="true" />
      <div className="absolute -right-1 top-1/2 size-10 -translate-y-1/2 rounded-l-full bg-canvas" aria-hidden="true" />
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.2fr_1fr]">
        <span className="font-display text-6xl font-semibold text-honey-gold">01</span>
        <div><p className="text-base font-semibold uppercase tracking-[0.18em] text-honey-gold">Meet Malai</p><h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">Good food deserves a good beginning.</h1><p className="mt-5 text-base leading-7 text-vanilla-cream">Dairi brings fresh cream, cultured butter, desi ghee and raw honey to the everyday table.</p></div>
        <div className="mx-auto flex size-52 items-center justify-center rounded-full bg-honey-gold sm:size-60" aria-label="Malai, the Dairi calf mascot" role="img"><span className="font-display text-5xl font-semibold text-pail-blue">Malai</span></div>
      </div>
    </section>
    <section className="mx-auto grid max-w-4xl gap-5 py-10 sm:grid-cols-2"><div className="rounded-2xl border-2 border-honey-gold bg-vanilla-cream p-6"><h2 className="font-display text-2xl font-semibold text-pail-blue">A little care in every batch</h2><p className="mt-3 leading-7 text-ink-muted">Batch dates, storage guidance and delivery eligibility are shown so you can make an informed choice.</p></div><div className="rounded-2xl border border-border bg-surface p-6"><h2 className="font-display text-2xl font-semibold text-pail-blue">What Malai stands for</h2><p className="mt-3 leading-7 text-ink-muted">Warm service, clear information and food that fits naturally into your home.</p></div></section>
  </main>;
}

