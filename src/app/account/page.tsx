import Link from "next/link";

const shortcuts = [
  { href: "/account/orders", title: "Your demo orders", description: "Review orders placed in this browser session." },
  { href: "/account/addresses", title: "Saved addresses", description: "Manage addresses saved locally on this device." },
  { href: "/track-order", title: "Track an order", description: "Look up a demo order using its reference and checkout phone." },
];

export default function AccountPage() {
  return <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-ghee-amber">Your Dairi</p>
    <h1 className="mt-2 font-display text-4xl font-semibold text-pail-blue">Account</h1>
    <p className="mt-3 max-w-2xl leading-7 text-ink-muted">Guest checkout is available. These account tools are a local demo only—there is no sign-in or server account connected yet.</p>
    <div className="mt-8 grid gap-4 md:grid-cols-3">{shortcuts.map((item) => <Link key={item.href} href={item.href} className="rounded-2xl border border-border bg-surface p-6 shadow-soft transition hover:border-pail-blue"><h2 className="font-display text-xl font-semibold text-pail-blue">{item.title}</h2><p className="mt-2 text-sm leading-6 text-ink-muted">{item.description}</p><span className="mt-5 inline-block font-semibold text-pail-blue">Open →</span></Link>)}</div>
    <p className="mt-7 rounded-2xl bg-vanilla-cream p-5 text-sm leading-6 text-ink">Demo order history is stored in this browser tab. Saved addresses use this browser’s local storage. Do not use this demo for sensitive personal information.</p>
  </main>;
}
