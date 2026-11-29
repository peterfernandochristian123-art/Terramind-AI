"use client";

import { useEffect, useState } from "react";
import {
  Calendar,
  Droplets,
  Eye,
  FileText,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";
import { AreaTelemetryChart } from "@/components/dashboard/AreaTelemetryChart";
import { LiveEnvironmentWidget } from "@/components/dashboard/LiveEnvironmentWidget";
import { QuickActionsCard } from "@/components/dashboard/QuickActionsCard";
import { RecentAlertsCard } from "@/components/dashboard/RecentAlertsCard";
import { RecentReportsList } from "@/components/dashboard/RecentReportsList";
import { ReportCategoriesChart } from "@/components/dashboard/ReportCategoriesChart";
import { StatCard } from "@/components/dashboard/StatCard";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useUserLocation } from "@/components/providers/LocationProvider";
import { Badge } from "@/components/ui/Badge";
import {
  getSavedEcoReports,
  subscribeEcoReports,
  type SavedEcoReport,
} from "@/lib/eco-reports-store";
import type {
  LiveEnvironmentResponse,
  TimeframeKey,
} from "@/lib/environment-api";

const EMPTY_SERIES = [
  { label: "—", value: 0 },
  { label: "—", value: 0 },
  { label: "—", value: 0 },
  { label: "—", value: 0 },
  { label: "—", value: 0 },
];

export default function DashboardOverviewPage() {
  const { locale, t } = useLanguage();
  const { userLocation } = useUserLocation();
  const [timeframe, setTimeframe] = useState<TimeframeKey>("weekly");
  const [sdgFilter, setSdgFilter] = useState<"all" | "SDG 6" | "SDG 13" | "SDG 15">("all");
  const [envData, setEnvData] = useState<LiveEnvironmentResponse | null>(null);
  const [reports, setReports] = useState<SavedEcoReport[]>([]);

  useEffect(() => {
    const sync = () => setReports(getSavedEcoReports());
    sync();
    return subscribeEcoReports(sync);
  }, []);

  useEffect(() => {
    let active = true;
    const url = userLocation
      ? `/api/environment?lat=${userLocation.lat}&lon=${userLocation.lon}&name=${encodeURIComponent(
        userLocation.name
      )}&country=${encodeURIComponent(userLocation.country)}`
      : "/api/environment?city=jakarta";

    fetch(url)
      .then((r) => (r.ok ? r.json() : null))
      .then((json: LiveEnvironmentResponse | null) => {
        if (active && json) setEnvData(json);
      })
      .catch(() => { });

    return () => {
      active = false;
    };
  }, [userLocation]);

  const filteredReports =
    sdgFilter === "all"
      ? reports
      : reports.filter((r) => r.sdg === sdgFilter);

  const waterCount = filteredReports.filter((r) => r.sdg === "SDG 6").length;
  const highSeverityCount = filteredReports.filter(
    (r) => r.severity === "High" || r.severity === "Critical"
  ).length;
  const liveAqi = envData?.airQuality?.usAqi;

  const liveCards = [
    {
      id: "total-reports",
      label: locale === "id" ? "Total Laporan Analisa" : "Total Analyzed Reports",
      value: String(filteredReports.length),
      delta: "Real-Time",
      sublabel:
        locale === "id" ? "Tersimpan dari AI Scanner" : "Saved from AI Scanner",
      icon: FileText,
      accent: "emerald" as const,
    },
    {
      id: "water-issues",
      label: locale === "id" ? "Laporan Air (SDG 6)" : "Water Reports (SDG 6)",
      value: String(waterCount),
      delta: "SDG 6",
      sublabel:
        locale === "id" ? "Pemantauan kualitas air" : "Water quality monitoring",
      icon: Droplets,
      accent: "cyan" as const,
    },
    {
      id: "high-severity",
      label: locale === "id" ? "Risiko Tinggi / Kritis" : "High / Critical Risk",
      value: String(highSeverityCount),
      delta: locale === "id" ? "Prioritas" : "Priority",
      sublabel:
        locale === "id" ? "Butuh tindak lanjut cepat" : "Needs prompt follow-up",
      icon: Trash2,
      accent: "purple" as const,
    },
    {
      id: "live-aqi",
      label: locale === "id" ? "Kualitas Udara (US AQI)" : "Air Quality (US AQI)",
      value: liveAqi !== null && liveAqi !== undefined ? String(liveAqi) : "—",
      delta: envData?.city?.name ?? "GPS",
      sublabel: "Open-Meteo Live",
      icon: Eye,
      accent: "cyan" as const,
    },
  ];

  const periodLabel =
    timeframe === "daily"
      ? locale === "id"
        ? "Real-Time · 7 Hari Terakhir"
        : "Real-Time · Last 7 Days"
      : timeframe === "weekly"
        ? locale === "id"
          ? "Real-Time · 5 Minggu Terakhir"
          : "Real-Time · Last 5 Weeks"
        : locale === "id"
          ? "Real-Time · 6 Bulan Terakhir"
          : "Real-Time · Last 6 Months";

  const activeTrend = envData?.trends?.[timeframe];
  const aqiSeries = activeTrend
    ? activeTrend.map((p) => ({ label: p.label, value: p.aqi }))
    : EMPTY_SERIES;
  const tempSeries = activeTrend
    ? activeTrend.map((p) => ({ label: p.label, value: p.temp }))
    : EMPTY_SERIES;

  const latestAqi = envData?.airQuality?.usAqi;
  const latestTemp = envData?.weather?.temperature;
  const maxAqi = Math.max(...aqiSeries.map((d) => d.value));
  const maxTemp = Math.max(...tempSeries.map((d) => d.value));

  return (
    <div className="mx-auto max-w-7xl space-y-5 animate-fade-up">
      {/* Top Real-Time Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/25 bg-[#0b1913]/90 px-3 py-1.5 text-xs font-semibold text-[#f4fbf8]">
            <Calendar className="h-3.5 w-3.5 text-emerald-400" />
            {periodLabel}
          </span>

          <select
            aria-label={locale === "id" ? "Filter SDG" : "Filter SDG"}
            value={sdgFilter}
            onChange={(e) =>
              setSdgFilter(e.target.value as "all" | "SDG 6" | "SDG 13" | "SDG 15")
            }
            className="rounded-xl border border-white/12 bg-[#0b1913]/90 px-3 py-1.5 text-xs font-semibold text-[#c4dad0] focus:border-emerald-400/50 focus:outline-none"
          >
            <option value="all" className="bg-[#0b101b] text-[#f4f7fb]">
              {t.dashboard.overview.allSdgs}
            </option>
            <option value="SDG 6" className="bg-[#0b101b] text-[#f4f7fb]">
              SDG 6 · {locale === "id" ? "Air Bersih" : "Clean Water"}
            </option>
            <option value="SDG 13" className="bg-[#0b101b] text-[#f4f7fb]">
              SDG 13 · {locale === "id" ? "Aksi Iklim" : "Climate Action"}
            </option>
            <option value="SDG 15" className="bg-[#0b101b] text-[#f4f7fb]">
              SDG 15 · {locale === "id" ? "Ekosistem Darat" : "Life on Land"}
            </option>
          </select>

          <select
            aria-label={locale === "id" ? "Pilih rentang waktu" : "Select timeframe"}
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value as TimeframeKey)}
            className="rounded-xl border border-emerald-400/30 bg-[#0b1913]/90 px-3 py-1.5 text-xs font-semibold text-emerald-200 focus:border-emerald-400/60 focus:outline-none"
          >
            <option value="daily" className="bg-[#0b101b] text-[#f4f7fb]">
              {locale === "id" ? "Harian" : "Daily"}
            </option>
            <option value="weekly" className="bg-[#0b101b] text-[#f4f7fb]">
              {locale === "id" ? "Mingguan" : "Weekly"}
            </option>
            <option value="monthly" className="bg-[#0b101b] text-[#f4f7fb]">
              {locale === "id" ? "Bulanan" : "Monthly"}
            </option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="emerald" dot>
            {locale === "id" ? "LIVE REAL-TIME" : "LIVE REAL-TIME"}
          </Badge>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-[#0b1913]/80 text-[#9bb3a8]">
            <SlidersHorizontal className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>

      {/* Live Real-Time Environmental Telemetry */}
      <section aria-label="Live environmental telemetry">
        <LiveEnvironmentWidget />
      </section>

      {/* Row 1: 4 Real-Time KPI Stat Cards */}
      <section
        aria-label="Overview statistics"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {liveCards.map((stat) => (
          <StatCard
            key={stat.id}
            label={stat.label}
            value={stat.value}
            delta={stat.delta}
            sublabel={stat.sublabel}
            icon={stat.icon}
            accent={stat.accent}
            sparkline={aqiSeries.map((d) => d.value)}
          />
        ))}
      </section>

      {/* Row 2: 3-Column Glassmorphic Analytics Grid */}
      <section
        aria-label="Environmental analytics"
        className="grid gap-4 lg:grid-cols-12"
      >
        <div className="lg:col-span-4">
          <AreaTelemetryChart
            title={
              locale === "id"
                ? `Tren Kualitas Udara (AQI · ${timeframe === "daily"
                  ? "Harian"
                  : timeframe === "weekly"
                    ? "Mingguan"
                    : "Bulanan"
                })`
                : `Air Quality Trend (AQI · ${timeframe})`
            }
            metricValue={latestAqi !== null && latestAqi !== undefined ? `${latestAqi}` : "—"}
            metricDelta={envData?.city?.name ?? "Real-Time"}
            peakLabel={`Peak: ${maxAqi} AQI`}
            accent="cyan"
            data={aqiSeries}
          />
        </div>

        <div className="lg:col-span-4">
          <AreaTelemetryChart
            title={
              locale === "id"
                ? `Tren Suhu Udara (°C · ${timeframe === "daily"
                  ? "Harian"
                  : timeframe === "weekly"
                    ? "Mingguan"
                    : "Bulanan"
                })`
                : `Temperature Trend (°C · ${timeframe})`
            }
            metricValue={
              latestTemp !== null && latestTemp !== undefined ? `${latestTemp}°C` : "—"
            }
            metricDelta={envData?.city?.name ?? "Real-Time"}
            peakLabel={`Peak: ${maxTemp}°C`}
            accent="emerald"
            data={tempSeries}
          />
        </div>

        <div className="lg:col-span-4">
          <ReportCategoriesChart />
        </div>
      </section>

      {/* Row 3: Recent Reports Table + Recent Notifications */}
      <section
        aria-label="Reports and notifications"
        className="grid gap-4 lg:grid-cols-12"
      >
        <div className="lg:col-span-7">
          <RecentReportsList />
        </div>
        <div className="lg:col-span-5">
          <RecentAlertsCard />
        </div>
      </section>

      {/* Quick Actions */}
      <section aria-label="Quick actions">
        <QuickActionsCard />
      </section>
    </div>
  );
}
