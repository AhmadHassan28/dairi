export function BatchProof() {
  const proofItems = [
    ["Harvest region", "Details pending confirmation", "TODO"],
    ["Batch code", "Shown on every product", "Traceable"],
    ["Lab report", "Link pending upload", "TODO"],
  ];

  return (
    <section className="bg-canvas">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-olive">Know what you are bringing home</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-pail-blue sm:text-4xl">Every batch has a story.</h2>
          <p className="mt-4 leading-7 text-ink-muted">We are preparing the batch and sourcing details for this page. Confirmed evidence will be added as it becomes available.</p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {proofItems.map(([label, value, tag]) => (
            <div key={label} className="rounded-2xl border border-border bg-white p-5">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-honey-gold">{tag}</span>
              <h3 className="mt-4 font-display text-xl font-semibold text-pail-blue">{label}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-muted">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
