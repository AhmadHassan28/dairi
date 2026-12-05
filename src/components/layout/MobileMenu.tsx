"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle, Phone, X } from "lucide-react";
import { useStoreUi } from "@/components/layout/StoreUiProvider";
import { MalaiCelebratingSvg } from "@/components/brand/MalaiIllustrations";
import { siteConfig } from "@/config/site";

export default function MobileMenu() {
  const { isMobileMenuOpen, setMobileMenuOpen, setWhatsAppOpen } = useStoreUi();

  if (!isMobileMenuOpen) return null;

  const close = () => setMobileMenuOpen(false);
  const telHref = siteConfig.phone.startsWith("TODO")
    ? undefined
    : `tel:${siteConfig.phone.replace(/\s+/g, "")}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-pail-blue text-light-on-primary min-h-screen flex flex-col justify-between px-6 py-6 gap-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      {/* Top Bar: Brand + Close */}
      <div className="flex items-center justify-between gap-4">
        <Link href="/" onClick={close} className="inline-flex items-center gap-1.5">
          <span className="font-display text-headline-lg text-light-on-primary tracking-tight">
            dairi
          </span>
          <span className="w-2.5 h-2.5 rounded-full bg-honey-gold mb-3" aria-hidden="true" />
        </Link>
        <button
          type="button"
          onClick={close}
          aria-label="Close menu"
          className="w-11 h-11 rounded-full bg-deep-blue text-light-on-primary flex items-center justify-center hover:bg-honey-gold hover:text-ink-dark transition-colors"
        >
          <X className="size-6" aria-hidden="true" />
        </button>
      </div>

      {/* Primary Large Navigation Links */}
      <nav aria-label="Mobile menu" className="flex flex-col gap-2.5">
        <Link
          href="/search"
          onClick={close}
          className="text-left font-display text-headline-md text-light-on-primary hover:text-honey-gold transition-colors py-0.5"
        >
          Shop all
        </Link>
        <Link
          href="/category/fresh-cream"
          onClick={close}
          className="text-left font-display text-headline-md text-light-on-primary hover:text-honey-gold transition-colors py-0.5"
        >
          Fresh Cream
        </Link>
        <Link
          href="/category/artisan-butter"
          onClick={close}
          className="text-left font-display text-headline-md text-light-on-primary hover:text-honey-gold transition-colors py-0.5"
        >
          Artisan Butter
        </Link>
        <Link
          href="/category/desi-ghee"
          onClick={close}
          className="text-left font-display text-headline-md text-light-on-primary hover:text-honey-gold transition-colors py-0.5"
        >
          Desi Ghee
        </Link>
        <Link
          href="/category/raw-honey"
          onClick={close}
          className="text-left font-display text-headline-md text-light-on-primary hover:text-honey-gold transition-colors py-0.5"
        >
          Raw Honey
        </Link>

        <div className="border-t border-vanilla-cream/25 my-2" />

        <Link
          href="/meet-malai"
          onClick={close}
          className="text-left font-display text-title-lg text-vanilla-cream hover:text-honey-gold transition-colors py-0.5"
        >
          About Malai
        </Link>
        <Link
          href="/how-we-keep-it-fresh"
          onClick={close}
          className="text-left font-display text-title-lg text-vanilla-cream hover:text-honey-gold transition-colors py-0.5"
        >
          How we keep it fresh
        </Link>
        <Link
          href="/faq"
          onClick={close}
          className="text-left font-display text-title-lg text-vanilla-cream hover:text-honey-gold transition-colors py-0.5"
        >
          FAQs
        </Link>
        <Link
          href="/track-order"
          onClick={close}
          className="text-left font-display text-title-lg text-vanilla-cream hover:text-honey-gold transition-colors py-0.5"
        >
          Track Order
        </Link>
      </nav>

      {/* Bottom: Phone & WhatsApp Buttons + Malai Mascot */}
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-2 gap-3">
          {telHref ? (
            <a
              href={telHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-deep-blue text-light-on-primary px-4 py-3 font-label text-label-md hover:bg-vanilla-cream hover:text-ink-dark transition-colors"
            >
              <Phone className="size-4" aria-hidden="true" />
              <span>Call us</span>
            </a>
          ) : (
            <Link
              href="/contact"
              onClick={close}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-deep-blue text-light-on-primary px-4 py-3 font-label text-label-md hover:bg-vanilla-cream hover:text-ink-dark transition-colors"
            >
              <Phone className="size-4" aria-hidden="true" />
              <span>Contact</span>
            </Link>
          )}
          <button
            type="button"
            onClick={() => {
              close();
              setWhatsAppOpen(true);
            }}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-honey-gold text-ink-dark px-4 py-3 font-label text-label-md hover:bg-vanilla-cream transition-colors"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </button>
        </div>

        <div className="bg-deep-blue rounded-xl px-5 py-4 flex items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <span className="font-display text-title-lg text-honey-gold">Malai says hi!</span>
            <span className="font-body text-body-md text-vanilla-cream">
              Makkhan lagao, zindagi banao.
            </span>
          </div>
          <div className="w-16 h-16 shrink-0" aria-label="Malai calf mascot">
            <MalaiCelebratingSvg />
          </div>
        </div>
      </div>
    </div>
  );
}
