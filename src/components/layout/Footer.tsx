"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Camera, Globe, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useStoreUi } from "@/components/layout/StoreUiProvider";

export default function Footer() {
  const pathname = usePathname();
  const { setWhatsAppOpen } = useStoreUi();
  const missingLicense = !siteConfig.pfaLicense;
  const isCheckout = pathname === "/checkout";
  const isConfirmation = pathname.startsWith("/checkout/success");

  if (isCheckout || isConfirmation) {
    return (
      <footer
        id="footer"
        className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 lg:px-12 pt-8 pb-28"
      >
        <div className="bg-pail-blue text-light-on-primary rounded-xl p-8 sm:p-10 flex flex-wrap items-center justify-between gap-6">
          <Link href="/" className="inline-flex items-center gap-1.5">
            <span className="font-display text-headline-lg text-light-on-primary">dairi</span>
            <span className="w-2.5 h-2.5 rounded-full bg-honey-gold mb-3" aria-hidden="true" />
          </Link>
          <p className="font-body text-body-md text-vanilla-cream">
            PFA Licence:{" "}
            {siteConfig.pfaLicense ?? "TODO — verified license number required"} •{" "}
            {siteConfig.phone} • Cash on Delivery &amp; Bank transfer / Raast
          </p>
        </div>
      </footer>
    );
  }

  return (
    <footer
      id="footer"
      className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 lg:px-12 pt-8 pb-24 sm:pb-28"
    >
      <div className="bg-pail-blue text-light-on-primary rounded-xl p-8 sm:p-12 flex flex-col gap-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand & PFA Licence */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <Link href="/" className="inline-flex items-center gap-1.5 self-start">
              <span className="font-display text-headline-lg text-light-on-primary">dairi</span>
              <span className="w-2.5 h-2.5 rounded-full bg-honey-gold mb-3" aria-hidden="true" />
            </Link>
            <p className="font-body text-body-md text-vanilla-cream">
              {siteConfig.tagline} Flat delivery fee PKR {siteConfig.deliveryFeeRupees}. Cash on
              Delivery &amp; Bank transfer / Raast.
            </p>
            <p className="inline-flex items-center self-start rounded-full bg-honey-gold text-ink-dark px-4 py-1.5 font-label text-label-md">
              PFA Licence:{" "}
              {siteConfig.pfaLicense ?? "TODO — verified license number required"}
            </p>
            {missingLicense && (
              <p className="rounded-md bg-deep-blue px-3.5 py-2 text-sm font-semibold text-honey-gold">
                Development warning: NEXT_PUBLIC_PFA_LICENSE is not configured.
              </p>
            )}
          </div>

          {/* Customer Care & Timings */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <h2 className="font-headline text-title-lg text-honey-gold">Customer Care</h2>
            <p className="font-body text-body-md text-vanilla-cream">
              Phone: {siteConfig.phone}
            </p>
            <p className="font-body text-body-md text-vanilla-cream">
              WhatsApp: {siteConfig.whatsapp}
            </p>
            <p className="font-body text-body-md text-vanilla-cream">
              Dispatch Hub: {siteConfig.dispatchAddress}
            </p>
            <p className="font-body text-body-md text-vanilla-cream">
              Timings: TODO — confirm dispatch timings
            </p>
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setWhatsAppOpen(true)}
                aria-label="Instagram & updates"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-deep-blue text-light-on-primary hover:bg-honey-gold hover:text-ink-dark transition-colors"
              >
                <Camera className="size-5" aria-hidden="true" />
              </button>
              <Link
                href="/meet-malai"
                aria-label="Meet Malai"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-deep-blue text-light-on-primary hover:bg-honey-gold hover:text-ink-dark transition-colors"
              >
                <Globe className="size-5" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => setWhatsAppOpen(true)}
                aria-label="WhatsApp"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-deep-blue text-light-on-primary hover:bg-honey-gold hover:text-ink-dark transition-colors"
              >
                <MessageCircle className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Policy Links */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <h2 className="font-headline text-title-lg text-honey-gold">Help &amp; Policies</h2>
            <ul className="grid grid-cols-2 gap-2.5">
              <li>
                <Link
                  href="/meet-malai"
                  className="font-body text-body-md text-vanilla-cream hover:text-honey-gold"
                >
                  Meet Malai
                </Link>
              </li>
              <li>
                <Link
                  href="/how-we-keep-it-fresh"
                  className="font-body text-body-md text-vanilla-cream hover:text-honey-gold"
                >
                  Cold-Chain
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="font-body text-body-md text-vanilla-cream hover:text-honey-gold"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="font-body text-body-md text-vanilla-cream hover:text-honey-gold"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/policies/delivery"
                  className="font-body text-body-md text-vanilla-cream hover:text-honey-gold"
                >
                  Delivery Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/policies/replacement"
                  className="font-body text-body-md text-vanilla-cream hover:text-honey-gold"
                >
                  Replacement Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/policies/privacy"
                  className="font-body text-body-md text-vanilla-cream hover:text-honey-gold"
                >
                  Privacy
                </Link>
              </li>
              <li>
                <Link
                  href="/policies/terms"
                  className="font-body text-body-md text-vanilla-cream hover:text-honey-gold"
                >
                  Terms
                </Link>
              </li>
              <li>
                <Link
                  href="/track-order"
                  className="font-body text-body-md text-vanilla-cream hover:text-honey-gold"
                >
                  Track Order
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Storage, Allergen & Replacement Policy Summary */}
        <div className="border-t border-deep-blue pt-6 flex flex-col gap-2 text-vanilla-cream">
          <p className="font-body text-body-md">
            <strong>Storage &amp; Allergen Notice:</strong> Dairy products contain milk. Refrigerate
            cream and butter at 2–4°C immediately on arrival; store desi ghee and honey in a cool,
            dry place. Do not feed honey to infants under 12 months.
          </p>
          <p className="font-body text-body-md">
            <strong>Perishable Replacement Policy:</strong> TODO — confirm the claim window and
            photo requirements for chilled tubs or glass jars damaged on arrival.
          </p>
        </div>
      </div>
    </footer>
  );
}
