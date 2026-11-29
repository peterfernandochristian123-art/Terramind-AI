"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Calendar,
  CloudRain,
  ExternalLink,
  Flame,
  LocateFixed,
  MapPin,
  RefreshCw,
  Thermometer,
  Wind,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useUserLocation } from "@/components/providers/LocationProvider";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";
import { SkeletonCard } from "@/components/ui/LoadingState";
import {
  CITY_PRESETS,
  getAqiStatus,
  type LiveEnvironmentResponse,
} from "@/lib/environment-api";

export function LiveEnvironmentWidget() {
  const { locale, t } = useLanguage();
  const { userLocation, status: locationStatus, requestLocation } =
    useUserLocation();
  const [cityId, setCityId] = useState("jakarta");
  const [manualOverride, setManualOverride] = useState(false);
  const [data, setData] = useState<LiveEnvironmentResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const interval = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(interval);
  }, []);

  const formattedNow = now
    ? new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(now)
    : "";

  // Automatically switch to user's GPS location when granted
  useEffect(() => {
    if (userLocation && !manualOverride) {
      setCityId("my-location");
    }
  }, [userLocation, manualOverride]);

  const fetchEnvironment = useCallback(
    async (selectedCity: string) => {
      let url = `/api/environment?city=${encodeURIComponent(selectedCity)}`;
      if (selectedCity === "my-location" && userLocation) {
        url = `/api/environment?lat=${userLocation.lat}&lon=${userLocation.lon}&name=${encodeURIComponent(
          userLocation.name
        )}&country=${encodeURIComponent(userLocation.country)}`;
      }
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Request failed (${res.status})`);
      }
      return (await res.json()) as LiveEnvironmentResponse;
    },
    [userLocation]
  );

  useEffect(() => {
    if (cityId === "my-location" && !userLocation) return;
    let active = true;
    fetchEnvironment(cityId)
      .then((json) => {
        if (!active) return;
        setData(json);
        setError(null);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(
          err instanceof Error
            ? err.message
            : "Unable to fetch live environmental data"
        );
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [cityId, userLocation, fetchEnvironment]);

  const handleCityChange = (nextCity: string) => {
    setLoading(true);
    setError(null);
    setManualOverride(nextCity !== "my-location");
    setCityId(nextCity);
  };

  const handleUseMyLocation = () => {
    setManualOverride(false);
    if (userLocation) {
      setLoading(true);
      setCityId("my-location");
    } else {
      requestLocation();
    }
  };

  const handleRefresh = async () => {
    setLoading(true);
    setError(null);
    try {
      const json = await fetchEnvironment(cityId);
      setData(json);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to fetch live environmental data"
      );
    } finally {
      setLoading(false);
    }
  };

  const aqiStatus = getAqiStatus(data?.airQuality?.usAqi ?? null, locale);

  return (
    <GlassCard variant="elevated" className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-[family-name:var(--font-display)] text-base font-bold text-[#f4f7fb]">
              {t.dashboard.overview.liveTitle}
            </h2>
            <Badge variant="emerald" dot>
              LIVE API · Open-Meteo &amp; NASA EONET
            </Badge>
          </div>
          <p className="text-xs font-medium text-[#c2cbd8]">
            {t.dashboard.overview.liveSubtitle}
          </p>
          {formattedNow && (
            <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-cyan-300/90">
              <Calendar className="h-3 w-3" />
              <span>{formattedNow}</span>
            </p>
          )}
        </div>

        {/* City Selector & Refresh */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-xl border border-white/12 bg-[#06090F]/80 px-3 py-1.5">
            <MapPin className="h-3.5 w-3.5 text-cyan-300" />
            <select
              aria-label="Select city for live environmental data"
              value={cityId}
              onChange={(e) => handleCityChange(e.target.value)}
              className="bg-transparent text-xs font-semibold text-[#f4f7fb] focus:outline-none"
            >
              {userLocation && (
                <option
                  value="my-location"
                  className="bg-[#0b101b] text-emerald-300"
                >
                  {locale === "id" ? "Lokasi Anda: " : "My Location: "}
                  {userLocation.name}, {userLocation.country}
                </option>
              )}
              {CITY_PRESETS.map((city) => (
                <option
                  key={city.id}
                  value={city.id}
                  className="bg-[#0b101b] text-[#f4f7fb]"
                >
                  {city.name}, {city.country}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={handleUseMyLocation}
            title={locale === "id" ? "Gunakan Lokasi Saya (GPS)" : "Use My Location (GPS)"}
            aria-label={locale === "id" ? "Gunakan Lokasi Saya" : "Use My Location"}
            className={`rounded-xl border p-2 transition ${cityId === "my-location" && userLocation
              ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
              : "border-white/12 bg-[#06090F]/80 text-[#c2cbd8] hover:border-cyan-400/40 hover:text-cyan-200"
              }`}
          >
            <LocateFixed
              className={`h-3.5 w-3.5 ${locationStatus === "prompting" ? "animate-pulse" : ""
                }`}
            />
          </button>
          <button
            type="button"
            onClick={handleRefresh}
            disabled={loading}
            aria-label="Refresh live environmental data"
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/12 bg-[#06090F]/80 text-[#c2cbd8] transition-colors hover:border-cyan-400/40 hover:text-cyan-300 disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {/* Body */}
      {loading && !data ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <SkeletonCard className="p-4" />
          <SkeletonCard className="p-4" />
          <SkeletonCard className="p-4" />
          <SkeletonCard className="p-4" />
        </div>
      ) : error ? (
        <div className="rounded-xl border border-amber-400/25 bg-amber-500/10 p-4 text-xs text-amber-200">
          {error}
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Open-Meteo Live Metrics */}
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-xl border border-white/10 bg-[#06090F]/70 p-4">
              <div className="flex items-center justify-between text-xs text-[#c2cbd8]">
                <span className="font-semibold">{t.dashboard.overview.tempLabel}</span>
                <Thermometer className="h-4 w-4 text-cyan-300" />
              </div>
              <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[#f4f7fb]">
                {data?.weather?.temperature !== null &&
                  data?.weather?.temperature !== undefined
                  ? `${data.weather.temperature}°C`
                  : "—"}
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#8896ab]">
                {t.dashboard.overview.humidityLabel}: {data?.weather?.humidity ?? "—"}% · {t.dashboard.overview.rainLabel}:{" "}
                {data?.weather?.precipitation ?? "—"} mm
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#06090F]/70 p-4">
              <div className="flex items-center justify-between text-xs text-[#c2cbd8]">
                <span className="font-semibold">{t.dashboard.overview.aqiLabel}</span>
                <Badge variant={aqiStatus.variant}>{aqiStatus.label}</Badge>
              </div>
              <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[#f4f7fb]">
                {data?.airQuality?.usAqi ?? "—"}
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#8896ab]">
                {t.dashboard.overview.aqiSource}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#06090F]/70 p-4">
              <div className="flex items-center justify-between text-xs text-[#c2cbd8]">
                <span className="font-semibold">{t.dashboard.overview.pmLabel}</span>
                <CloudRain className="h-4 w-4 text-emerald-300" />
              </div>
              <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[#f4f7fb]">
                {data?.airQuality?.pm25 !== null &&
                  data?.airQuality?.pm25 !== undefined
                  ? `${data.airQuality.pm25} µg/m³`
                  : "—"}
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#8896ab]">
                PM2.5 · PM10: {data?.airQuality?.pm10 ?? "—"} µg/m³
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#06090F]/70 p-4">
              <div className="flex items-center justify-between text-xs text-[#c2cbd8]">
                <span className="font-semibold">{t.dashboard.overview.windLabel}</span>
                <Wind className="h-4 w-4 text-purple-300" />
              </div>
              <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[#f4f7fb]">
                {data?.weather?.windSpeed !== null &&
                  data?.weather?.windSpeed !== undefined
                  ? `${data.weather.windSpeed} km/h`
                  : "—"}
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#8896ab]">
                CO: {data?.airQuality?.carbonMonoxide ?? "—"} µg/m³
              </p>
            </div>
          </div>

          {/* NASA EONET Live Global Events */}
          <div className="rounded-xl border border-white/10 bg-[#06090F]/70 p-4 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-white/8 pb-2.5">
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-cyan-300" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#f4f7fb]">
                  {t.dashboard.overview.nasaEventsTitle}
                </h3>
              </div>
              <span className="font-mono text-[10px] font-semibold text-emerald-300">
                {t.dashboard.overview.globalTag}
              </span>
            </div>

            {data?.events && data.events.length > 0 ? (
              <ul className="mt-3 space-y-2.5">
                {data.events.map((ev) => (
                  <li
                    key={ev.id}
                    className="flex items-start justify-between gap-2 rounded-lg border border-white/6 bg-white/[0.02] p-2.5"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-[#f4f7fb]">
                        {ev.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-[#8896ab]">
                        {ev.category}
                        {ev.date
                          ? ` · ${new Intl.DateTimeFormat(
                              locale === "id" ? "id-ID" : "en-US",
                              {
                                weekday: "short",
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              }
                            ).format(new Date(ev.date))}`
                          : ""}
                      </p>
                    </div>
                    {ev.link && (
                      <a
                        href={ev.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${ev.title} source`}
                        className="shrink-0 text-cyan-300 transition-colors hover:text-emerald-300"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-xs text-[#8896ab]">
                {t.dashboard.overview.noEvents}
              </p>
            )}
          </div>
        </div>
      )}
    </GlassCard>
  );
}
