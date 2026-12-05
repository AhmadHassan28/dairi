"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { categoryLinks } from "@/config/navigation";

export default function MobileMenu() {
  return (
    <details className="relative md:hidden">
      <summary aria-label="Open menu" className="flex min-h-11 min-w-11 cursor-pointer list-none items-center justify-center rounded-full hover:bg-pail-blue-deep"><Menu aria-hidden="true" className="size-5" /></summary>
      <div className="absolute end-0 top-12 z-30 w-64 rounded-2xl border border-border bg-surface p-3 text-ink shadow-soft">
        <p className="px-3 pb-2 font-display text-xl font-semibold">Shop Dairi</p>
        {categoryLinks.map((link) => <Link key={link.href} href={link.href} className="flex min-h-11 items-center rounded-xl px-3 text-sm font-medium hover:bg-vanilla-cream">{link.label}</Link>)}
        <Link href="/account" className="flex min-h-11 items-center rounded-xl px-3 text-sm font-medium hover:bg-vanilla-cream">Account</Link>
      </div>
    </details>
  );
}
