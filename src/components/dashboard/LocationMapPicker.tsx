"use client";

import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Loader2, LocateFixed, MapPin, Search, X } from "lucide-react";

interface NominatimResult {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
}

interface LocationMapPickerProps {
  initialLat: number;
  initialLon: number;
  location: string;
  onSelectLocation: (payload: { location: string; lat: number; lon: number }) => void;
  searchPlaceholder: string;
  useMyLocationLabel: string;
  hintText: string;
  resolvingText: string;
}

function createPinIcon() {
  return L.divIcon({
    className: "terramind-map-pin",
    html: `<div style="
      width: 28px;
      height: 28px;
      border-radius: 50% 50% 50% 0;
      background: linear-gradient(135deg, #10b981, #06b6d4);
      transform: rotate(-45deg);
      border: 2.5px solid #ffffff;
      box-shadow: 0 4px 14px rgba(16, 185, 129, 0.55);
      display: flex;
      align-items: center;
      justify-content: center;
    "><div style="
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: #06090F;
      transform: rotate(45deg);
    "></div></div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 28],
  });
}

export default function LocationMapPicker({
  initialLat,
  initialLon,
  location,
  onSelectLocation,
  searchPlaceholder,
  useMyLocationLabel,
  hintText,
  resolvingText,
}: LocationMapPickerProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const onSelectRef = useRef(onSelectLocation);
  onSelectRef.current = onSelectLocation;

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<NominatimResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [resolving, setResolving] = useState(false);
  const [locating, setLocating] = useState(false);
  const [coords, setCoords] = useState<{ lat: number; lon: number }>({
    lat: initialLat,
    lon: initialLon,
  });

  const reverseGeocode = async (lat: number, lon: number) => {
    setResolving(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=16&addressdetails=1`
      );
      if (res.ok) {
        const data = await res.json();
        const name =
          data?.display_name || `${lat.toFixed(5)}, ${lon.toFixed(5)}`;
        onSelectRef.current({ location: name, lat, lon });
      } else {
        onSelectRef.current({
          location: `${lat.toFixed(5)}, ${lon.toFixed(5)}`,
          lat,
          lon,
        });
      }
    } catch {
      onSelectRef.current({
        location: `${lat.toFixed(5)}, ${lon.toFixed(5)}`,
        lat,
        lon,
      });
    } finally {
      setResolving(false);
    }
  };

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [initialLat, initialLon],
      zoom: 13,
      zoomControl: true,
    });

    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
      {
        attribution: "&copy; OpenStreetMap &copy; CARTO",
        maxZoom: 19,
      }
    ).addTo(map);

    const marker = L.marker([initialLat, initialLon], {
      icon: createPinIcon(),
      draggable: true,
    }).addTo(map);

    marker.on("dragend", () => {
      const pos = marker.getLatLng();
      setCoords({ lat: pos.lat, lon: pos.lng });
      reverseGeocode(pos.lat, pos.lng);
    });

    map.on("click", (e: L.LeafletMouseEvent) => {
      const { lat, lng } = e.latlng;
      marker.setLatLng([lat, lng]);
      setCoords({ lat, lon: lng });
      reverseGeocode(lat, lng);
    });

    mapRef.current = map;
    markerRef.current = marker;

    return () => {
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, [initialLat, initialLon]);

  // Debounced Nominatim search
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 3) {
      setResults([]);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&limit=5&addressdetails=1&q=${encodeURIComponent(
            trimmed
          )}`,
          { signal: controller.signal }
        );
        if (res.ok) {
          const data: NominatimResult[] = await res.json();
          setResults(data);
        }
      } catch {
        // Ignore abort errors
      } finally {
        setSearching(false);
      }
    }, 350);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const movePinTo = (lat: number, lon: number, zoom = 15) => {
    setCoords({ lat, lon });
    if (markerRef.current) {
      markerRef.current.setLatLng([lat, lon]);
    }
    if (mapRef.current) {
      mapRef.current.flyTo([lat, lon], zoom, { duration: 0.8 });
    }
  };

  const handleSelectSuggestion = (item: NominatimResult) => {
    const lat = parseFloat(item.lat);
    const lon = parseFloat(item.lon);
    movePinTo(lat, lon, 15);
    onSelectLocation({ location: item.display_name, lat, lon });
    setQuery("");
    setResults([]);
  };

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        movePinTo(lat, lon, 15);
        reverseGeocode(lat, lon);
        setLocating(false);
      },
      () => {
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  return (
    <div className="space-y-2.5">
      {/* Google Maps-style search bar + My Location */}
      <div className="relative">
        <div className="flex items-center gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-xl border border-white/15 bg-[#06090F]/95 px-3 py-2 focus-within:border-emerald-400/60">
            <Search className="h-4 w-4 shrink-0 text-emerald-300" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full bg-transparent text-sm text-[#f4f7fb] placeholder:text-[#8896ab] focus:outline-none"
            />
            {searching ? (
              <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-cyan-300" />
            ) : (
              query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setResults([]);
                  }}
                  aria-label="Clear search"
                  className="text-[#8896ab] hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )
            )}
          </div>

          <button
            type="button"
            onClick={handleUseMyLocation}
            disabled={locating}
            className="flex shrink-0 items-center gap-1.5 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-3 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/20 disabled:opacity-50"
          >
            {locating ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <LocateFixed className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">{useMyLocationLabel}</span>
          </button>
        </div>

        {/* Autocomplete dropdown */}
        {results.length > 0 && (
          <ul className="absolute z-[1000] mt-1.5 max-h-52 w-full overflow-y-auto rounded-xl border border-white/15 bg-[#0b111d] shadow-2xl">
            {results.map((item) => (
              <li key={item.place_id}>
                <button
                  type="button"
                  onClick={() => handleSelectSuggestion(item)}
                  className="flex w-full items-start gap-2.5 border-b border-white/6 px-3.5 py-2.5 text-left text-xs text-[#e2e8f0] transition last:border-none hover:bg-emerald-500/15"
                >
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span className="line-clamp-2">{item.display_name}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Interactive Map */}
      <div className="relative overflow-hidden rounded-xl border border-white/15">
        <div ref={mapContainerRef} className="h-56 w-full z-0" />
        <div className="pointer-events-none absolute bottom-2 left-2 z-[400] rounded-lg bg-[#06090F]/85 px-2.5 py-1 text-[11px] font-medium text-[#c2cbd8] backdrop-blur-sm">
          {resolving ? resolvingText : hintText}
        </div>
      </div>

      {/* Selected location summary */}
      <div className="flex items-start justify-between gap-3 rounded-xl border border-emerald-400/20 bg-emerald-500/5 px-3 py-2 text-xs">
        <div className="flex items-start gap-2 text-[#e2e8f0]">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
          <span className="line-clamp-2">
            {location || `${coords.lat.toFixed(5)}, ${coords.lon.toFixed(5)}`}
          </span>
        </div>
        <span className="shrink-0 font-mono text-[11px] text-cyan-300">
          {coords.lat.toFixed(4)}, {coords.lon.toFixed(4)}
        </span>
      </div>
    </div>
  );
}
