"use client";

import React, { useState } from "react";
import { CheckCircle2, MessageCircle, Phone, X } from "lucide-react";
import { useStoreUi } from "@/components/layout/StoreUiProvider";
import { useCity } from "@/hooks/useCity";
import { useCartStore } from "@/store/cart";
import { siteConfig } from "@/config/site";
import { formatPKR } from "@/lib/format";
import { getCartSubtotal, getOrderTotal } from "@/lib/order-totals";

export default function SupportModals() {
  const { isWhatsAppOpen, setWhatsAppOpen } = useStoreUi();
  const { city } = useCity();
  const items = useCartStore((state) => state.items);
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);

  if (!isWhatsAppOpen) return null;

  const subtotal = getCartSubtotal(items);
  const total = getOrderTotal(subtotal);

  const whatsappDigits = siteConfig.whatsapp.replace(/\D/g, "");
  const hasRealWhatsapp = whatsappDigits.length >= 10 && !siteConfig.whatsapp.startsWith("TODO");
  const telHref = siteConfig.phone.startsWith("TODO")
    ? undefined
    : `tel:${siteConfig.phone.replace(/\s+/g, "")}`;

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (hasRealWhatsapp) {
      const summary =
        items.length > 0
          ? ` Basket: ${items.map((i) => `${i.productName} ${i.size} x${i.quantity}`).join(", ")} (${formatPKR(total)}).`
          : "";
      const text = `Assalam-o-Alaikum Dairi (${city}): ${note.trim() || "Bulk / gift enquiry"}${summary}`;
      window.open(
        `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(text)}`,
        "_blank",
        "noopener,noreferrer",
      );
    }
    setSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-ink-dark/65 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setWhatsAppOpen(false);
          setSent(false);
        }
      }}
    >
      <div className="w-full max-w-lg bg-card-surface border border-cream-border rounded-xl p-6 sm:p-8 shadow-xl flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="inline-flex self-start rounded-full bg-honey-gold text-ink-dark px-3 py-0.5 font-label text-sm">
              Lahore Dispatch Desk
            </span>
            <h2 id="wa-modal-title" className="font-display text-headline-md text-ink-dark">
              Chat on WhatsApp
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setWhatsAppOpen(false);
              setSent(false);
            }}
            aria-label="Close WhatsApp dialog"
            className="w-10 h-10 rounded-full bg-canvas-bg border border-cream-border text-ink-dark flex items-center justify-center hover:bg-vanilla-cream"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        {sent ? (
          <div className="bg-vanilla-cream border-2 border-meadow-green rounded-lg p-5 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-meadow-green font-label text-label-lg">
              <CheckCircle2 className="size-5 shrink-0" aria-hidden="true" />
              <span>
                {hasRealWhatsapp
                  ? `WhatsApp draft opened for ${siteConfig.whatsapp}`
                  : "Demo enquiry recorded locally"}
              </span>
            </div>
            <p className="font-body text-body-md text-ink-dark">
              {hasRealWhatsapp
                ? "Send your message in WhatsApp to reach our Lahore dispatch desk."
                : "WhatsApp number is pending launch configuration in siteConfig. No external message was sent."}
            </p>
            <button
              type="button"
              onClick={() => {
                setWhatsAppOpen(false);
                setSent(false);
                setNote("");
              }}
              className="self-start rounded-full bg-pail-blue text-light-on-primary px-6 py-2.5 font-label text-label-md"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSendWhatsApp} className="flex flex-col gap-4">
            <p className="font-body text-body-md text-ink-muted">
              Planning a dawat, wedding gift hamper, or bulk kitchen order in{" "}
              <strong className="text-ink-dark">{city}</strong>? Message our dispatch desk (
              <span className="tabular-nums font-medium text-ink-dark">{siteConfig.whatsapp}</span>
              ).
            </p>

            {items.length > 0 && (
              <div className="bg-vanilla-cream border border-cream-border rounded-lg p-3.5 text-sm font-body text-ink-dark">
                <span className="font-label font-semibold">
                  Current Basket ({items.length} lines):{" "}
                </span>
                {items.map((i) => `${i.productName} ${i.size} ×${i.quantity}`).join(", ")} —{" "}
                <span className="tabular-nums font-semibold">{formatPKR(total)}</span>
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label htmlFor="wa-note" className="font-label text-label-md text-ink-dark">
                Your message
              </label>
              <textarea
                id="wa-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Assalam-o-Alaikum! I'd like to schedule a morning delivery or bulk hamper..."
                className="w-full rounded-md border border-cream-border bg-card-surface text-ink-dark px-4 py-3 font-body text-body-md focus:outline-none focus:ring-2 focus:ring-pail-blue"
              />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              {telHref && (
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-pail-blue bg-card-surface text-ink-dark px-5 py-2.5 font-label text-label-md hover:bg-vanilla-cream"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  <span>Call {siteConfig.phone}</span>
                </a>
              )}
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-honey-gold text-ink-dark px-6 py-2.5 font-label text-label-lg hover:scale-[1.01] transition-transform"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                <span>Send Message</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
