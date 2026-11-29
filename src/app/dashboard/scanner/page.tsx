"use client";

import { useEffect, useState, type FormEvent } from "react";
import dynamic from "next/dynamic";
import { useUserLocation } from "@/components/providers/LocationProvider";
import {
  AlertCircle,
  BrainCircuit,
  CheckCircle2,
  Keyboard,
  Loader2,
  Map as MapIcon,
  MapPin,
  ScanSearch,
  Sparkles,
} from "lucide-react";

const LocationMapPicker = dynamic(
  () => import("@/components/dashboard/LocationMapPicker"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-56 items-center justify-center rounded-xl border border-white/12 bg-[#06090F]/80 text-xs text-[#8896ab]">
        <Loader2 className="mr-2 h-4 w-4 animate-spin text-emerald-400" />
        Loading map...
      </div>
    ),
  }
);
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SdgBadge } from "@/components/ui/SdgBadge";
import { CITY_PRESETS } from "@/lib/environment-api";
import { addSavedEcoReport } from "@/lib/eco-reports-store";
import type { SdgCode } from "@/lib/design-tokens";

interface ScanResult {
  severity: "Low" | "Moderate" | "High" | "Critical";
  primarySdg: SdgCode;
  ecoReportTitle: string;
  summary: string;
  potentialCauses: string[];
  recommendedActions: string[];
}

const SDG_OPTIONS: SdgCode[] = ["SDG 6", "SDG 13", "SDG 15"];

export default function DashboardScannerPage() {
  const { locale, t } = useLanguage();
  const { userLocation } = useUserLocation();
  const [selectedSdg, setSelectedSdg] = useState<SdgCode>("SDG 6");
  const [cityId, setCityId] = useState("jakarta");
  const [locationMode, setLocationMode] = useState<"typing" | "map">("typing");
  const [location, setLocation] = useState("");
  const [pinnedCoords, setPinnedCoords] = useState<{
    lat: number;
    lon: number;
  } | null>(null);
  const [observation, setObservation] = useState("");

  useEffect(() => {
    if (userLocation && !location && !pinnedCoords) {
      setLocation(`${userLocation.name}, ${userLocation.country}`);
      setPinnedCoords({ lat: userLocation.lat, lon: userLocation.lon });
    }
  }, [userLocation, location, pinnedCoords]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [liveContext, setLiveContext] = useState<string | null>(null);

  const handleScan = async (e: FormEvent) => {
    e.preventDefault();
    if (!observation.trim()) {
      setError("Please describe the environmental observation first.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/ai/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sdg: selectedSdg,
          cityId,
          location,
          observation,
          locale,
          lat: locationMode === "map" ? pinnedCoords?.lat : undefined,
          lon: locationMode === "map" ? pinnedCoords?.lon : undefined,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json?.error || `Scan failed (${res.status})`);
      }
      setResult(json.analysis);
      setLiveContext(json.liveContext ?? null);
      if (json.analysis) {
        const fallbackCity =
          CITY_PRESETS.find((c) => c.id === cityId)?.name ?? "Jakarta";
        addSavedEcoReport({
          title: json.analysis.ecoReportTitle,
          location: location.trim() || fallbackCity,
          sdg: json.analysis.primarySdg,
          severity: json.analysis.severity,
          summary: json.analysis.summary,
          potentialCauses: json.analysis.potentialCauses ?? [],
          recommendedActions: json.analysis.recommendedActions ?? [],
          liveContext: json.liveContext ?? null,
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to run AI scan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 animate-fade-up">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#f4f7fb]">
            {t.dashboard.scanner.title}
          </h1>
          <p className="mt-1 text-sm font-medium text-[#c2cbd8]">
            {t.dashboard.scanner.subtitle}
          </p>
        </div>
        <Badge variant="emerald" dot>
          {t.dashboard.scanner.badge}
        </Badge>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Input Form */}
        <GlassCard variant="elevated" className="space-y-5 lg:col-span-7">
          <form onSubmit={handleScan} className="space-y-5">
            <div className="flex items-center justify-between border-b border-white/8 pb-3">
              <div className="flex items-center gap-2">
                <ScanSearch className="h-4.5 w-4.5 text-emerald-300" />
                <h2 className="text-sm font-bold text-[#f4f7fb]">
                  {t.dashboard.scanner.inputTitle}
                </h2>
              </div>
              <select
                aria-label="Reference city for live telemetry"
                value={cityId}
                onChange={(e) => setCityId(e.target.value)}
                className="rounded-lg border border-white/12 bg-[#06090F]/90 px-2.5 py-1 text-xs font-semibold text-[#f4f7fb] focus:border-emerald-400/50 focus:outline-none"
              >
                {CITY_PRESETS.map((city) => (
                  <option key={city.id} value={city.id}>
                    Telemetry: {city.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Selectable SDG Chips */}
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#c2cbd8]">
                {t.dashboard.scanner.selectSdg}
              </p>
              <div className="flex flex-wrap gap-2">
                {SDG_OPTIONS.map((code) => {
                  const active = selectedSdg === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setSelectedSdg(code)}
                      className={`rounded-full transition-all ${
                        active
                          ? "ring-2 ring-emerald-400/70 ring-offset-2 ring-offset-[#06090F]"
                          : "opacity-75 hover:opacity-100"
                      }`}
                    >
                      <SdgBadge code={code} />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative space-y-3 overflow-hidden rounded-2xl border border-emerald-400/20 bg-[#06090F]/65 p-4">
              {loading && (
                <div
                  aria-hidden="true"
                  className="animate-scan-sweep pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-transparent via-emerald-400/25 to-transparent"
                />
              )}

              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-semibold text-emerald-300">
                  {loading ? t.dashboard.scanner.scanning : t.dashboard.scanner.ready}
                </span>
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>

              {/* Location Mode Switcher: Typing vs Google Maps */}
              <div className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#06090F]/80 p-1">
                <button
                  type="button"
                  onClick={() => setLocationMode("typing")}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    locationMode === "typing"
                      ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/40"
                      : "text-[#8896ab] hover:text-[#f4f7fb]"
                  }`}
                >
                  <Keyboard className="h-3.5 w-3.5" />
                  {t.dashboard.scanner.modeTyping}
                </button>
                <button
                  type="button"
                  onClick={() => setLocationMode("map")}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    locationMode === "map"
                      ? "bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/40"
                      : "text-[#8896ab] hover:text-[#f4f7fb]"
                  }`}
                >
                  <MapIcon className="h-3.5 w-3.5" />
                  {t.dashboard.scanner.modeMap}
                </button>
              </div>

              {locationMode === "typing" ? (
                <div className="flex items-center gap-2 rounded-xl border border-white/12 bg-[#06090F]/90 px-3.5 py-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-cyan-400" />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => {
                      setLocation(e.target.value);
                      setPinnedCoords(null);
                    }}
                    placeholder={t.dashboard.scanner.locationPlaceholder}
                    className="w-full bg-transparent text-sm text-[#f4f7fb] placeholder:text-[#8896ab] focus:outline-none"
                  />
                </div>
              ) : (
                <LocationMapPicker
                  initialLat={
                    pinnedCoords?.lat ??
                    (CITY_PRESETS.find((c) => c.id === cityId) ?? CITY_PRESETS[0])
                      .lat
                  }
                  initialLon={
                    pinnedCoords?.lon ??
                    (CITY_PRESETS.find((c) => c.id === cityId) ?? CITY_PRESETS[0])
                      .lon
                  }
                  location={location}
                  onSelectLocation={({ location: nextLoc, lat, lon }) => {
                    setLocation(nextLoc);
                    setPinnedCoords({ lat, lon });
                  }}
                  searchPlaceholder={t.dashboard.scanner.mapSearchPlaceholder}
                  useMyLocationLabel={t.dashboard.scanner.useMyLocation}
                  hintText={t.dashboard.scanner.mapHint}
                  resolvingText={t.dashboard.scanner.resolvingLocation}
                />
              )}

              <textarea
                rows={5}
                value={observation}
                onChange={(e) => setObservation(e.target.value)}
                placeholder={t.dashboard.scanner.obsPlaceholder}
                className="w-full rounded-xl border border-white/12 bg-[#06090F]/90 p-3.5 text-sm text-[#f4f7fb] placeholder:text-[#8896ab] focus:border-emerald-400/50 focus:outline-none"
              />
            </div>

            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-xs text-amber-200">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <span>{error}</span>
              </div>
            )}

            <div className="flex justify-end">
              <Button type="submit" disabled={loading} variant="primary">
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {t.dashboard.scanner.analyzing}
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    {t.dashboard.scanner.runScan}
                  </>
                )}
              </Button>
            </div>
          </form>
        </GlassCard>

        {/* AI Output Panel */}
        <GlassCard variant="cyan" className="flex flex-col justify-between gap-5 lg:col-span-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/8 pb-3">
              <div className="flex items-center gap-2">
                <BrainCircuit className="h-4.5 w-4.5 text-cyan-300" />
                <h2 className="text-sm font-bold text-[#f4f7fb]">
                  {t.dashboard.scanner.outputTitle}
                </h2>
              </div>
              {result ? (
                <Badge variant="emerald">{result.severity}</Badge>
              ) : (
                <Badge variant="neutral">{t.dashboard.scanner.awaiting}</Badge>
              )}
            </div>

            {result ? (
              <div className="space-y-4 animate-fade-up">
                <div className="space-y-1.5">
                  <SdgBadge code={result.primarySdg} />
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#f4f7fb]">
                    {result.ecoReportTitle}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#c2cbd8]">
                    {result.summary}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#06090F]/70 p-3.5 space-y-2">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                    {t.dashboard.scanner.causesTitle}
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#f4f7fb]">
                    {result.potentialCauses.map((cause) => (
                      <li key={cause} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{cause}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#06090F]/70 p-3.5 space-y-2">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                    {t.dashboard.scanner.actionsTitle}
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#f4f7fb]">
                    {result.recommendedActions.map((action) => (
                      <li key={action} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {liveContext && (
                  <p className="font-mono text-[10px] text-[#8896ab]">
                    Grounded with: {liveContext}
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-3 py-6 text-center">
                <p className="text-sm font-semibold text-[#f4f7fb]">
                  {t.dashboard.scanner.emptyTitle}
                </p>
                <p className="text-xs leading-relaxed text-[#c2cbd8]">
                  {t.dashboard.scanner.emptyBody}
                </p>
              </div>
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
