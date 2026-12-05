"use client";

import { ArrowUp, MessageCircle } from "lucide-react";

export default function FloatingActions() {
  return (
    <div className="fixed bottom-4 end-4 z-30 flex flex-col gap-3">
      <a href="#whatsapp-order" aria-label="WhatsApp ordering placeholder" className="flex size-12 items-center justify-center rounded-full bg-meadow-green text-white shadow-soft hover:brightness-95"><MessageCircle aria-hidden="true" className="size-6" /></a>
      <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex size-12 items-center justify-center rounded-full bg-pail-blue text-white shadow-soft hover:bg-pail-blue-deep"><ArrowUp aria-hidden="true" className="size-5" /></button>
    </div>
  );
}
