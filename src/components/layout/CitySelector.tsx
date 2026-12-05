"use client";

import { MapPin } from "lucide-react";
import { supportedCities } from "@/config/cities";
import { useCity } from "@/hooks/useCity";

export default function CitySelector() {
  const { city, chooseCity } = useCity();

  return (
    <details className="relative">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-full px-3 text-sm font-medium text-white hover:bg-pail-blue-deep">
        <MapPin aria-hidden="true" className="size-4 text-honey-gold" />
        <span className="hidden sm:inline">Delivering to:</span> {city}
      </summary>
      <div className="absolute start-0 top-12 z-30 w-64 rounded-2xl border border-border bg-surface p-3 text-ink shadow-soft">
        <p className="mb-2 text-sm font-semibold">Choose your city</p>
        <div className="space-y-1">
          {supportedCities.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => chooseCity(option)}
              className="flex min-h-11 w-full items-center justify-between rounded-xl px-3 text-start text-sm hover:bg-vanilla-cream"
            >
              {option}
              {option !== "Lahore" && <span className="text-xs text-ink-muted">Cold-chain unavailable</span>}
            </button>
          ))}
        </div>
      </div>
    </details>
  );
}
