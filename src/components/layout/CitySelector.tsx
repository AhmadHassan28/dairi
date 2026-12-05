"use client";

import { MapPin } from "lucide-react";
import { supportedCities } from "@/config/cities";
import { useCity } from "@/hooks/useCity";

export default function CitySelector() {
  const { city, chooseCity } = useCity();
  const coldChainStatus = city === "Lahore" ? "Cold-chain available" : "Cold-chain unavailable";

  return (
    <details className="relative">
      <summary className="flex min-h-12 cursor-pointer list-none items-center gap-1 rounded-full border-2 border-honey-gold px-2 py-1.5 text-base font-semibold text-white hover:bg-pail-blue-deep sm:gap-2 sm:px-4">
        <MapPin aria-hidden="true" className="size-5 shrink-0 text-honey-gold" />
        <span className="flex max-w-[8.25rem] flex-col leading-tight sm:max-w-none">
          <span><span className="hidden sm:inline">Delivering to: </span>{city}</span>
          <span className="text-sm font-medium text-honey-gold">{coldChainStatus}</span>
        </span>
      </summary>
      <div className="absolute start-0 top-14 z-30 w-[min(21rem,calc(100vw-2rem))] rounded-2xl border border-border bg-surface p-3 text-ink shadow-soft">
        <p className="mb-2 px-2 text-base font-semibold">Choose your city</p>
        <div className="space-y-1">
          {supportedCities.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => chooseCity(option)}
              className="flex min-h-12 w-full items-center justify-between gap-2 rounded-xl px-3 text-start text-base hover:bg-vanilla-cream"
            >
              {option}
              <span className="text-sm text-ink-muted">{option === "Lahore" ? "Cold-chain available" : "Cold-chain unavailable"}</span>
            </button>
          ))}
        </div>
      </div>
    </details>
  );
}
