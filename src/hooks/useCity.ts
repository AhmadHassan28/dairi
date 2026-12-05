"use client";

import { useEffect } from "react";
import { supportedCities } from "@/config/cities";
import { useLocationStore } from "@/store/location";

export function useCity() {
  const city = useLocationStore((state) => state.city);
  const setCity = useLocationStore((state) => state.setCity);

  useEffect(() => {
    const savedCity = document.cookie.split("; ").find((cookie) => cookie.startsWith("dairi-city="))?.split("=")[1];
    if (!savedCity) return;
    const decodedCity = decodeURIComponent(savedCity);
    if (supportedCities.includes(decodedCity as (typeof supportedCities)[number]) && decodedCity !== city) setCity(decodedCity);
  }, [city, setCity]);

  function chooseCity(nextCity: string) {
    setCity(nextCity);
    document.cookie = `dairi-city=${encodeURIComponent(nextCity)}; path=/; max-age=31536000; samesite=lax`;
  }

  return { city, chooseCity };
}
