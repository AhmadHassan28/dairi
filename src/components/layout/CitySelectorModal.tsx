"use client";

import React, { useState } from "react";
import { CheckCircle2, Circle, Snowflake, X } from "lucide-react";
import { useCity } from "@/hooks/useCity";
import { useStoreUi } from "@/components/layout/StoreUiProvider";
import type { SupportedCity } from "@/config/cities";

const CITY_CARDS: {
  name: SupportedCity;
  coldChain: boolean;
  badge: string;
  description: string;
}[] = [
  {
    name: "Lahore",
    coldChain: true,
    badge: "Cold-chain available",
    description: "All 5 products • Morning & evening chilled slots",
  },
  {
    name: "Islamabad",
    coldChain: false,
    badge: "Ghee and honey only",
    description: "Desi Ghee & Honey • 2–3 day cushioned courier",
  },
  {
    name: "Rawalpindi",
    coldChain: false,
    badge: "Ghee and honey only",
    description: "Desi Ghee & Honey • 2–3 day cushioned courier",
  },
  {
    name: "Karachi",
    coldChain: false,
    badge: "Ghee and honey only",
    description: "Desi Ghee & Honey • 2–3 day cushioned courier",
  },
];

function CitySelectorDialog({
  initialCity,
  onConfirm,
  onClose,
}: {
  initialCity: string;
  onConfirm: (nextCity: string) => void;
  onClose: () => void;
}) {
  const [draftCity, setDraftCity] = useState<string>(initialCity);

  return (
    <div
      className="fixed inset-0 z-50 bg-ink-dark/65 flex items-end md:items-center justify-center md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="city-dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full md:max-w-2xl bg-card-surface border-t md:border border-cream-border rounded-t-xl md:rounded-xl px-5 pt-3 pb-7 md:p-8 shadow-xl flex flex-col gap-4 md:gap-6 max-h-[92vh] overflow-y-auto">
        {/* Mobile Drag Handle */}
        <div
          className="md:hidden w-12 h-1.5 rounded-full bg-cream-border mx-auto"
          aria-hidden="true"
        />

        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2
              id="city-dialog-title"
              className="font-display text-headline-lg-mobile md:text-headline-lg text-ink-dark"
            >
              Where should we deliver?
            </h2>
            <p className="hidden md:block font-body text-body-md text-ink-muted">
              Pick your city so we show the right products and delivery slots.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close city selector"
            className="w-10 h-10 md:w-11 md:h-11 shrink-0 rounded-full bg-canvas-bg border border-cream-border text-ink-dark flex items-center justify-center hover:bg-vanilla-cream transition-colors"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        {/* 4 City Cards (2x2 on Desktop, stacked on Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 md:gap-4 items-stretch">
          {CITY_CARDS.map((option) => {
            const isSelected = draftCity === option.name;
            return (
              <button
                key={option.name}
                type="button"
                onClick={() => setDraftCity(option.name)}
                className={`text-left rounded-lg p-4 md:p-5 flex md:flex-col items-center md:items-stretch justify-between gap-3 h-full transition-colors ${
                  isSelected
                    ? "border-2 border-pail-blue bg-vanilla-cream"
                    : "border border-cream-border bg-card-surface hover:border-pail-blue"
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-1.5 md:gap-2">
                  <span className="font-display text-title-lg text-ink-dark">
                    {option.name}
                  </span>
                  {isSelected ? (
                    <CheckCircle2
                      className="hidden md:inline-block size-6 text-pail-blue shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <Circle
                      className="hidden md:inline-block size-6 text-ink-muted/30 shrink-0"
                      aria-hidden="true"
                    />
                  )}

                  <span
                    className={`md:hidden inline-flex items-center rounded-full px-3 py-0.5 font-label text-sm ${
                      option.coldChain
                        ? "bg-meadow-green text-light-on-fresh"
                        : "bg-honey-tint border border-honey-gold text-ink-dark"
                    }`}
                  >
                    {option.badge}
                  </span>
                </div>

                {/* Desktop badge + description */}
                <div className="hidden md:flex flex-col items-start gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-label text-label-md ${
                      option.coldChain
                        ? "bg-meadow-green text-light-on-fresh"
                        : "bg-honey-tint border border-honey-gold text-ink-dark"
                    }`}
                  >
                    {option.badge}
                  </span>
                  <p className="font-body text-body-md text-ink-muted">
                    {option.description}
                  </p>
                </div>

                {/* Mobile check icon */}
                {isSelected ? (
                  <CheckCircle2
                    className="md:hidden size-6 text-pail-blue shrink-0"
                    aria-hidden="true"
                  />
                ) : (
                  <Circle
                    className="md:hidden size-6 text-ink-muted/30 shrink-0"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Cold Chain Note */}
        <div className="bg-vanilla-cream border border-cream-border rounded-lg p-3.5 md:p-4 flex items-start md:items-center gap-2.5 md:gap-3">
          <Snowflake
            className="size-5 text-pail-blue shrink-0 mt-0.5 md:mt-0"
            aria-hidden="true"
          />
          <p className="font-body text-body-md text-ink-dark">
            Fresh Cream and Butter travel at 2–4°C in Lahore only. Desi Ghee and
            Honey ship across all 4 cities.
          </p>
        </div>

        {/* Confirm Button */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => onConfirm(draftCity)}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-pail-blue text-light-on-primary px-7 py-3.5 font-label text-label-lg hover:bg-deep-blue transition-colors"
          >
            Deliver to {draftCity}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CitySelectorModal() {
  const { city, chooseCity } = useCity();
  const { isCityModalOpen, setCityModalOpen } = useStoreUi();

  if (!isCityModalOpen) return null;

  return (
    <CitySelectorDialog
      key={city}
      initialCity={city}
      onConfirm={(nextCity) => {
        chooseCity(nextCity);
        setCityModalOpen(false);
      }}
      onClose={() => setCityModalOpen(false)}
    />
  );
}
