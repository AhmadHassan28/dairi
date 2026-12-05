"use client";

import { useLocationStore } from "@/store/location";

export function useCity() {
  const city = useLocationStore((state) => state.city);
  const setCity = useLocationStore((state) => state.setCity);

  function chooseCity(nextCity: string) {
    setCity(nextCity);
    document.cookie = `dairi-city=${encodeURIComponent(nextCity)}; path=/; max-age=31536000; samesite=lax`;
  }

  return { city, chooseCity };
}
