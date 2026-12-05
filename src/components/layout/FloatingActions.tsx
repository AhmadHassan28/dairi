"use client";

import { ArrowUp, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

export default function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setShowBackToTop(window.scrollY > 320);
    const footer = document.querySelector("footer");
    const observer = footer ? new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting), { threshold: 0.01 }) : null;

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    if (footer && observer) observer.observe(footer);

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      observer?.disconnect();
    };
  }, []);

  return (
    <nav aria-label="Quick actions" aria-hidden={footerVisible} className={`pointer-events-none fixed end-4 z-30 flex flex-col gap-3 transition-opacity [bottom:calc(6rem+env(safe-area-inset-bottom))] lg:bottom-6 ${footerVisible ? "opacity-0" : "opacity-100"}`}>
      <a href="#whatsapp-order" aria-label="WhatsApp ordering" tabIndex={footerVisible ? -1 : 0} className="pointer-events-auto flex size-12 items-center justify-center rounded-full bg-meadow-green text-white shadow-soft hover:brightness-95"><MessageCircle aria-hidden="true" className="size-6" /></a>
      {showBackToTop && <button type="button" aria-label="Back to top" tabIndex={footerVisible ? -1 : 0} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="pointer-events-auto flex size-12 items-center justify-center rounded-full bg-pail-blue text-white shadow-soft hover:bg-pail-blue-deep"><ArrowUp aria-hidden="true" className="size-5" /></button>}
    </nav>
  );
}
