export const supportedCities = ["Lahore", "Islamabad", "Rawalpindi", "Karachi"] as const;

export type SupportedCity = (typeof supportedCities)[number];
