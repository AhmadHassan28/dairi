import Link from "next/link";
import AuthActions from "@/components/account/AuthActions";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const instant = false;

const shortcuts = [
  { href: "/account/orders", title: "Your orders", description: "Review orders placed with your Dairi account." },
  { href: "/account/addresses", title: "Saved addresses", description: "Manage addresses saved locally on this device." },
  { href: "/track-order", title: "Track an order", description: "Look up a demo order using its reference and checkout phone." },
];

export default async function AccountPage() {
  const { data: { user } } = await (await createSupabaseServerClient()).auth.getUser();
  return <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-[0.16em] text-ghee-amber">Your Dairi</p><h1 className="mt-2 font-display text-4xl font-semibold text-pail-blue">Account</h1></div><AuthActions /></div>
    <p className="mt-3 max-w-2xl leading-7 text-ink-muted">{user ? `Signed in as ${user.email ?? "your account"}.` : "Guest checkout is available, or sign in to keep your orders connected to your account."}</p>
    <div className="mt-8 grid gap-4 md:grid-cols-3">{shortcuts.map((item) => <Link key={item.href} href={item.href} className="rounded-2xl border border-border bg-surface p-6 shadow-soft transition hover:border-pail-blue"><h2 className="font-display text-xl font-semibold text-pail-blue">{item.title}</h2><p className="mt-2 text-sm leading-6 text-ink-muted">{item.description}</p><span className="mt-5 inline-block font-semibold text-pail-blue">Open →</span></Link>)}</div>
    <p className="mt-7 rounded-2xl bg-vanilla-cream p-5 text-sm leading-6 text-ink">Signed-in order history is loaded from Supabase with row-level security. Guest orders can still be tracked with the order number and checkout phone.</p>
  </main>;
}
