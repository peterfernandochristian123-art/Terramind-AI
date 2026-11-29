"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export interface UserLocation {
  name: string;
  country: string;
  lat: number;
  lon: number;
}

export type LocationPermissionStatus =
  | "idle"
  | "prompting"
  | "granted"
  | "denied"
  | "unsupported";

interface LocationContextValue {
  userLocation: UserLocation | null;
  status: LocationPermissionStatus;
  requestLocation: () => void;
}

const LocationContext = createContext<LocationContextValue | null>(null);

const STORAGE_KEY = "terramind-user-location";

async function reverseGeocodeCity(
  lat: number,
  lon: number
): Promise<{ name: string; country: string }> {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10&addressdetails=1`
    );
    if (!res.ok) {
      return { name: `${lat.toFixed(2)}, ${lon.toFixed(2)}`, country: "GPS" };
    }
    const data = await res.json();
    const addr = data?.address ?? {};
    const cityName =
      addr.city ||
      addr.town ||
      addr.municipality ||
      addr.county ||
      addr.state_district ||
      addr.state ||
      `${lat.toFixed(2)}, ${lon.toFixed(2)}`;
    const country = addr.country || "GPS";
    return { name: cityName, country };
  } catch {
    return { name: `${lat.toFixed(2)}, ${lon.toFixed(2)}`, country: "GPS" };
  }
}

export function LocationProvider({ children }: { children: ReactNode }) {
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [status, setStatus] = useState<LocationPermissionStatus>("idle");

  const requestLocation = useCallback(() => {
    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      setStatus("unsupported");
      return;
    }

    setStatus("prompting");
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        const { name, country } = await reverseGeocodeCity(lat, lon);
        const resolved: UserLocation = { name, country, lat, lon };
        setUserLocation(resolved);
        setStatus("granted");
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(resolved));
        } catch {
          // Ignore storage quota errors
        }
      },
      () => {
        setStatus("denied");
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      setStatus("unsupported");
      return;
    }

    try {
      const cached = window.localStorage.getItem(STORAGE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached) as UserLocation;
        if (typeof parsed?.lat === "number" && typeof parsed?.lon === "number") {
          setUserLocation(parsed);
          setStatus("granted");
        }
      }
    } catch {
      // Ignore malformed cache
    }

    // Automatically request location permission when entering the site
    if ("permissions" in navigator && navigator.permissions.query) {
      navigator.permissions
        .query({ name: "geolocation" })
        .then((perm) => {
          if (perm.state === "denied") {
            setStatus("denied");
          } else {
            // "granted" or "prompt" -> triggers browser location prompt on first visit
            requestLocation();
          }
        })
        .catch(() => {
          requestLocation();
        });
    } else {
      requestLocation();
    }
  }, [requestLocation]);

  return (
    <LocationContext.Provider
      value={{ userLocation, status, requestLocation }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useUserLocation() {
  const ctx = useContext(LocationContext);
  if (!ctx) {
    throw new Error("useUserLocation must be used inside LocationProvider");
  }
  return ctx;
}
