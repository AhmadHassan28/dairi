"use client";

import { ArrowUp, MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createGenericWhatsAppLink } from "@/lib/whatsapp";

export default function FloatingActions() {
  const pathname = usePathname();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const whatsappUrl = createGenericWhatsAppLink();

  useEffect(() => {
    const updateScrollState = () => setShowBackToTop(window.scrollY > 280);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  if (pathname === "/checkout") return null;

  return (
    <nav
      aria-label="Quick actions"
      className="fixed bottom-6 right-6 z-40 hidden md:flex flex-col items-center gap-3"
    >
      {whatsappUrl && <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Order on WhatsApp"
        className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-honey-gold text-ink-dark shadow-md border-2 border-card-surface hover:scale-105 transition-transform"
      >
        <MessageCircle className="size-6" aria-hidden="true" />
      </a>}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-deep-blue text-light-on-primary shadow-md border-2 border-card-surface hover:bg-pail-blue transition-colors"
        >
          <ArrowUp className="size-5" aria-hidden="true" />
        </button>
      )}
    </nav>
  );
}
