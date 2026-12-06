"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Lock,
  MapPin,
  Menu,
  Search,
  ShoppingBag,
  Store,
  UserRound,
} from "lucide-react";
import { useCity } from "@/hooks/useCity";
import { useCartStore } from "@/store/cart";
import { useStoreUi } from "@/components/layout/StoreUiProvider";
import { mockProducts } from "@/data/mock";

const navCategories = [
  { label: "Shop all", href: "/search", matchPrefix: "/search" },
  { label: "Fresh Cream", href: "/category/fresh-cream", categorySlug: "fresh-cream" },
  { label: "Artisan Butter", href: "/category/artisan-butter", categorySlug: "artisan-butter" },
  { label: "Desi Ghee", href: "/category/desi-ghee", categorySlug: "desi-ghee" },
  { label: "Raw Honey", href: "/category/raw-honey", categorySlug: "raw-honey" },
] as const;

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { city } = useCity();
  const items = useCartStore((state) => state.items);
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const { setCityModalOpen, setCartDrawerOpen, setMobileMenuOpen } = useStoreUi();
  const [localSearch, setLocalSearch] = useState("");

  const isCheckout = pathname === "/checkout";
  const isConfirmation = pathname.startsWith("/checkout/success");

  // Streamlined Checkout Header
  if (isCheckout) {
    return (
      <header className="sticky top-0 z-40 w-full bg-pail-blue text-light-on-primary shadow-sm">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-[1fr_auto_1fr] md:grid-cols-12 items-center gap-2 lg:gap-6 py-3.5">
            <div className="md:col-span-5 flex items-center gap-3 min-w-0">
              <Link
                href="/cart"
                className="inline-flex items-center gap-1.5 shrink-0 rounded-full bg-deep-blue text-light-on-primary px-3 lg:px-4 py-2 font-label text-label-md hover:bg-honey-gold hover:text-ink-dark transition-colors"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                <span className="hidden sm:inline whitespace-nowrap">Back to Cart</span>
                <span className="sm:hidden">Cart</span>
              </Link>
            </div>

            <div className="md:col-span-2 flex justify-center">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-honey-gold"
              >
                <span className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-on-primary tracking-tight">
                  dairi
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-honey-gold mb-3" aria-hidden="true" />
              </Link>
            </div>

            <div className="md:col-span-5 flex items-center justify-end gap-3 min-w-0">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-deep-blue text-light-on-primary px-3 lg:px-4 py-2 font-label text-label-md">
                <Lock className="size-4" aria-hidden="true" />
                <span className="hidden sm:inline whitespace-nowrap">Secure Checkout</span>
                <span className="sm:hidden">Secure</span>
              </span>
            </div>
          </div>
        </div>
      </header>
    );
  }

  // Streamlined Order Confirmation Header
  if (isConfirmation) {
    return (
      <header className="sticky top-0 z-40 w-full bg-pail-blue text-light-on-primary shadow-sm">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-[1fr_auto_1fr] md:grid-cols-12 items-center gap-2 lg:gap-6 py-3.5">
            <div className="md:col-span-5 flex items-center min-w-0">
              <Link
                href="/search"
                className="inline-flex items-center gap-2 rounded-full bg-deep-blue text-light-on-primary px-3 sm:px-4 py-2 font-label text-label-md hover:bg-honey-gold hover:text-ink-dark transition-colors"
              >
                <Store className="size-4" aria-hidden="true" />
                <span className="hidden sm:inline whitespace-nowrap">Shop all</span>
                <span className="sm:hidden">Shop</span>
              </Link>
            </div>

            <div className="md:col-span-2 flex justify-center">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-honey-gold"
              >
                <span className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-on-primary tracking-tight">
                  dairi
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-honey-gold mb-3" aria-hidden="true" />
              </Link>
            </div>

            <div className="md:col-span-5 flex items-center justify-end min-w-0">
              <span className="inline-flex items-center gap-2 rounded-full bg-meadow-green text-light-on-fresh px-3 sm:px-4 py-2 font-label text-label-md">
                <CheckCircle2 className="size-4" aria-hidden="true" />
                <span className="hidden sm:inline whitespace-nowrap">Confirmed</span>
              </span>
            </div>
          </div>
        </div>
      </header>
    );
  }

  const activeProductSlug = pathname.startsWith("/product/")
    ? pathname.replace("/product/", "").split("/")[0]
    : null;
  const activeProductCategory = activeProductSlug
    ? mockProducts.find((p) => p.slug === activeProductSlug)?.category
    : null;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = localSearch.trim();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-pail-blue text-light-on-primary shadow-sm">
      <div className="max-w-[1320px] mx-auto px-3 sm:px-6 lg:px-12">
        {/* Tier 1: [1fr auto 1fr] on mobile so logo never collides; 12-col grid on md+ */}
        <div className="grid grid-cols-[1fr_auto_1fr] md:grid-cols-12 items-center gap-2 sm:gap-4 lg:gap-6 py-3 sm:py-3.5">
          {/* Left: Menu (mobile) + City Chip + Search (md+) */}
          <div className="md:col-span-5 flex items-center gap-1.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-deep-blue text-light-on-primary hover:bg-honey-gold hover:text-ink-dark transition-colors shrink-0"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setCityModalOpen(true)}
              aria-label={`Delivering to ${city}. Change city`}
              className="inline-flex items-center gap-1 sm:gap-2 min-w-0 max-w-full rounded-full bg-deep-blue text-light-on-primary px-2.5 sm:px-4 py-1.5 sm:py-2 font-label text-sm sm:text-label-md hover:bg-honey-gold hover:text-ink-dark transition-colors"
            >
              <MapPin className="size-4 shrink-0" aria-hidden="true" />
              <span className="hidden lg:inline whitespace-nowrap">Delivering to: {city}</span>
              <span className="lg:hidden truncate">{city}</span>
            </button>

            <form
              onSubmit={handleSearchSubmit}
              className="relative hidden md:block flex-1 max-w-[260px]"
              role="search"
            >
              <label htmlFor="header-search" className="sr-only">
                Search products
              </label>
              <Search
                className="size-4 absolute start-3.5 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="header-search"
                type="search"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Search cream, ghee..."
                className="w-full rounded-full bg-card-surface text-ink-dark placeholder:text-ink-muted border border-cream-border ps-10 pe-4 py-2 font-body text-body-md focus:outline-none focus:ring-2 focus:ring-honey-gold"
              />
            </form>
          </div>

          {/* Center: Wordmark */}
          <div className="md:col-span-2 flex justify-center shrink-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-1.5 sm:px-4 py-1 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-honey-gold"
            >
              <span className="font-display text-headline-lg-mobile sm:text-headline-lg text-light-on-primary tracking-tight">
                dairi
              </span>
              <span
                className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-honey-gold mb-2 sm:mb-3"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Right: Meet Malai / Account + Cart */}
          <div className="md:col-span-5 flex items-center justify-end gap-1.5 sm:gap-3 min-w-0">
            <Link
              href="/meet-malai"
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-label text-label-md transition-colors whitespace-nowrap shrink-0 ${
                pathname === "/meet-malai" || pathname === "/about"
                  ? "bg-honey-gold text-ink-dark"
                  : "bg-deep-blue text-light-on-primary hover:bg-honey-gold hover:text-ink-dark"
              }`}
            >
              <span>Meet Malai</span>
            </Link>

            <Link
              href="/account"
              aria-label="Account and orders"
              title="Account & demo orders"
              className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full bg-deep-blue text-light-on-primary hover:bg-honey-gold hover:text-ink-dark transition-colors shrink-0"
            >
              <UserRound className="size-5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              aria-label={`Shopping cart with ${cartCount} items`}
              className="inline-flex items-center gap-1.5 sm:gap-2.5 rounded-full bg-deep-blue text-light-on-primary ps-2.5 sm:ps-4 pe-2 sm:pe-3 py-1.5 sm:py-2 font-label text-label-md hover:bg-honey-gold hover:text-ink-dark transition-colors shrink-0"
            >
              <ShoppingBag className="size-5" aria-hidden="true" />
              <span className="hidden sm:inline">Cart</span>
              <span className="inline-flex items-center justify-center min-w-6 h-6 px-2 rounded-full bg-honey-gold text-ink-dark font-label text-label-md tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Tier 2: Category Navigation (md+) */}
        <nav
          aria-label="Product categories"
          className="hidden md:block border-t border-deep-blue py-2.5"
        >
          <ul className="flex items-center justify-center gap-8">
            {navCategories.map((cat) => {
              const isActive =
                ("matchPrefix" in cat &&
                  (pathname === cat.matchPrefix || pathname === "/")) ||
                ("categorySlug" in cat &&
                  (pathname === `/category/${cat.categorySlug}` ||
                    activeProductCategory === cat.categorySlug));

              return (
                <li key={cat.label}>
                  <Link
                    href={cat.href}
                    className={`font-label text-label-lg whitespace-nowrap transition-colors ${
                      isActive
                        ? "text-honey-gold underline underline-offset-4"
                        : "text-light-on-primary hover:text-honey-gold"
                    }`}
                  >
                    {cat.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/meet-malai"
                className={`font-label text-label-lg whitespace-nowrap transition-colors ${
                  pathname === "/meet-malai" || pathname === "/about"
                    ? "text-honey-gold underline underline-offset-4"
                    : "text-light-on-primary hover:text-honey-gold"
                }`}
              >
                Meet Malai
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
