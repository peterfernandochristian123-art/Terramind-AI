export interface CityPreset {
  id: string;
  name: string;
  country: string;
  lat: number;
  lon: number;
}

export interface LiveWeatherData {
  temperature: number | null;
  humidity: number | null;
  precipitation: number | null;
  windSpeed: number | null;
  time: string | null;
}

export interface LiveAirQualityData {
  usAqi: number | null;
  pm25: number | null;
  pm10: number | null;
  carbonMonoxide: number | null;
}

export interface NasaNaturalEvent {
  id: string;
  title: string;
  category: string;
  date: string;
  link: string | null;
}

export type TimeframeKey = "daily" | "weekly" | "monthly";

export interface TrendPoint {
  label: string;
  aqi: number;
  temp: number;
}

export interface LiveEnvironmentResponse {
  city: CityPreset;
  weather: LiveWeatherData | null;
  airQuality: LiveAirQualityData | null;
  events: NasaNaturalEvent[];
  trends?: Record<TimeframeKey, TrendPoint[]>;
  fetchedAt: string;
  sources: {
    openMeteoWeather: boolean;
    openMeteoAirQuality: boolean;
    nasaEonet: boolean;
  };
}

export const CITY_PRESETS: CityPreset[] = [
  { id: "jakarta", name: "Jakarta", country: "Indonesia", lat: -6.2088, lon: 106.8456 },
  { id: "bandung", name: "Bandung", country: "Indonesia", lat: -6.9175, lon: 107.6191 },
  { id: "surabaya", name: "Surabaya", country: "Indonesia", lat: -7.2575, lon: 112.7521 },
  { id: "yogyakarta", name: "Yogyakarta", country: "Indonesia", lat: -7.7956, lon: 110.3695 },
  { id: "singapore", name: "Singapore", country: "Singapore", lat: 1.3521, lon: 103.8198 },
];

export function getAqiStatus(
  aqi: number | null,
  locale: "en" | "id" = "en"
): {
  label: string;
  variant: "emerald" | "cyan" | "amber" | "neutral";
} {
  if (aqi === null) {
    return {
      label: locale === "id" ? "Tidak Tersedia" : "Unavailable",
      variant: "neutral",
    };
  }
  if (aqi <= 50) {
    return { label: locale === "id" ? "Baik" : "Good", variant: "emerald" };
  }
  if (aqi <= 100) {
    return { label: locale === "id" ? "Sedang" : "Moderate", variant: "cyan" };
  }
  return {
    label: locale === "id" ? "Tidak Sehat" : "Unhealthy",
    variant: "amber",
  };
}
